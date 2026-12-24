import { StatusCodes } from "http-status-codes";
import { AppError } from "../../shared/errors/AppError.js";
import { prisma } from "../../config/db.js";
import { env } from "../../config/env.js";

const calculateGrowth = async (
  model,
  whereCondition = {},
  db = prisma,
  now = new Date()
) => {
  const currentMonthStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    1
  );

  const prevMonthStart = new Date(
    now.getFullYear(),
    now.getMonth() - 1,
    1
  );

  const [totalCount, currentCount, prevCount] =
    await Promise.all([
      db[model].count({
        where: whereCondition
      }),

      db[model].count({
        where: {
          ...whereCondition,
          createdAt: {
            gte: currentMonthStart
          }
        }
      }),

      db[model].count({
        where: {
          ...whereCondition,
          createdAt: {
            gte: prevMonthStart,
            lt: currentMonthStart
          }
        }
      })
    ]);

  const growth =
    prevCount === 0
      ? currentCount > 0
        ? 100
        : 0
      : ((currentCount - prevCount) / prevCount) * 100;

  return {
    count: totalCount,
    growth: Math.round(growth)
  };
};

export const getDashboardMetrics = async (
  db = prisma,
  now = new Date()
) => {
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const [
    formEntries,
    projects,
    pages,
    blogs,
    unreadInquiries,
    newInquiriesToday
  ] = await Promise.all([
    calculateGrowth(
      "formSubmission",
      { deletedAt: null },
      db,
      now
    ),

    calculateGrowth(
      "project",
      { status: "PUBLISHED" },
      db,
      now
    ),

    calculateGrowth(
      "page",
      { status: "PUBLISHED", deletedAt: null },
      db,
      now
    ),

    calculateGrowth(
      "blog",
      { status: "PUBLISHED", deletedAt: null },
      db,
      now
    ),

    db.formSubmission.count({
      where: {
        isViewed: false,
        deletedAt: null
      }
    }),

    db.formSubmission.count({
      where: {
        createdAt: {
          gte: todayStart
        },
        deletedAt: null
      }
    })
  ]);

  return {
    unreadInquiries,
    newInquiriesToday,
    formEntries,
    projects,
    pages,
    blogs
  };
};

export const getLeadChartTimeline = async (
  range,
  db = prisma,
  now = new Date()
) => {
  let daysToSubtract = 30;

  if (range === "7D") daysToSubtract = 7;
  if (range === "1Y") daysToSubtract = 365;

  const startDate = new Date(now);

  startDate.setDate(
    startDate.getDate() - daysToSubtract
  );

  startDate.setHours(0, 0, 0, 0);

  const rawChartData = await db.$queryRaw`
    SELECT
      DATE(createdAt) as date,
      CAST(COUNT(id) AS UNSIGNED) as count
    FROM form_submissions
    WHERE createdAt >= ${startDate}
      AND deletedAt IS NULL
    GROUP BY DATE(createdAt)
    ORDER BY DATE(createdAt) ASC
  `;

  return rawChartData.map((row) => ({
    date: row.date.toISOString().split("T")[0],
    count: Number(row.count)
  }));
};

export const getSystemGlobalActivity = async (
  db = prisma
) => {
  const limit = 10;

  const [formNotes, blogRevisions, pageRevisions] =
    await Promise.all([
      db.formSubmissionNote.findMany({
        take: limit,
        orderBy: [
          { createdAt: "desc" },
          { id: "desc" }
        ],
        select: {
          id: true,
          createdAt: true,
          author: {
            select: { name: true }
          },
          submission: {
            select: {
              form: {
                select: { title: true }
              }
            }
          }
        }
      }),

      db.blogRevision.findMany({
        take: limit,
        orderBy: [
          { createdAt: "desc" },
          { id: "desc" }
        ],
        select: {
          id: true,
          createdAt: true,
          actor: {
            select: { name: true }
          },
          blog: {
            select: { title: true }
          }
        }
      }),

      db.pageRevision.findMany({
        take: limit,
        orderBy: [
          { createdAt: "desc" },
          { id: "desc" }
        ],
        select: {
          id: true,
          createdAt: true,
          actor: {
            select: { name: true }
          },
          page: {
            select: { title: true }
          }
        }
      })
    ]);

  const unifiedTimeline = [];

  formNotes.forEach((note) => {
    unifiedTimeline.push({
      id: `note_${note.id}`,
      type: "LEAD",
      text: `${note.author?.name || "Admin"} added a note to "${note.submission.form.title}" entry.`,
      time: note.createdAt
    });
  });

  blogRevisions.forEach((rev) => {
    unifiedTimeline.push({
      id: `blog_${rev.id}`,
      type: "BLOG",
      text: rev.actor
        ? `${rev.actor.name} updated blog: "${rev.blog.title}"`
        : `Blog "${rev.blog.title}" was modified`,
      time: rev.createdAt
    });
  });

  pageRevisions.forEach((rev) => {
    unifiedTimeline.push({
      id: `page_${rev.id}`,
      type: "PAGE",
      text: rev.actor
        ? `${rev.actor.name} updated page: "${rev.page.title}"`
        : `Page "${rev.page.title}" was modified`,
      time: rev.createdAt
    });
  });

  return unifiedTimeline
    .sort(
      (a, b) =>
        new Date(b.time) - new Date(a.time) ||
        a.id.localeCompare(b.id)
    )
    .slice(0, limit);
};

// Overall Dashboard Report

export const getDashboardReport = async () => {
  return prisma.$transaction(
    async (db) => {
      const now = new Date();

      const [
        metrics,
        formStatuses,
        projectStatuses,
        pageStatuses,
        blogStatuses,
        leadTimeline,
        recentEntries,
        activities
      ] = await Promise.all([
        getDashboardMetrics(db, now),

        db.formSubmission.groupBy({
          by: ["status"],
          where: { deletedAt: null },
          _count: { _all: true }
        }),

        db.project.groupBy({
          by: ["status"],
          _count: { _all: true }
        }),

        db.page.groupBy({
          by: ["status"],
          where: { deletedAt: null },
          _count: { _all: true }
        }),

        db.blog.groupBy({
          by: ["status"],
          where: { deletedAt: null },
          _count: { _all: true }
        }),

        getLeadChartTimeline("30D", db, now),

        db.formSubmission.findMany({
          where: {
            deletedAt: null
          },
          take: 4,
          orderBy: [
            { createdAt: "desc" },
            { id: "desc" }
          ],
          select: {
            status: true,
            isViewed: true,
            createdAt: true,
            form: {
              select: {
                title: true
              }
            }
          }
        }),

        getSystemGlobalActivity(db)
      ]);

      const statusCounts = (rows) =>
        Object.fromEntries(
          rows.map((row) => [
            row.status,
            row._count._all
          ])
        );

      return {
        generatedAt: now.toISOString(),

        metrics,

        statusBreakdown: {
          formEntries: statusCounts(formStatuses),
          projects: statusCounts(projectStatuses),
          pages: statusCounts(pageStatuses),
          blogs: statusCounts(blogStatuses)
        },

        leadTimeline,
        recentEntries,
        activities
      };
    },
    {
      isolationLevel: "RepeatableRead",
      maxWait: 5000,
      timeout: 15000
    }
  );
};

export const exportLeadsToCSV = async () => {
  const leads = await prisma.formSubmission.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: "desc" },
    include: {
      form: { select: { title: true } }
    }
  });

  const headers = [
    "Form Title", "Status", "Date Submitted", "IP Address", "Payload Data"
  ];

  const rows = leads.map(lead => {
    const safePayload = lead.payload ? JSON.stringify(lead.payload) : "N/A";
    
    return [
      lead.form?.title || "Unknown Form",
      lead.status,
      lead.createdAt.toISOString().split("T")[0],
      lead.ipAddress || "N/A",
      safePayload
    ];
  });

  const csvContent = [
    headers.join(","),
    ...rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(","))
  ].join("\n");

  return csvContent;
};

export const getRecentFormEntries = async (limit = 4) => {
  return await prisma.formSubmission.findMany({
    where: { deletedAt: null },
    take: Number(limit),
    orderBy: { createdAt: 'desc' },
    include: { form: { select: { title: true } } }
  });
};