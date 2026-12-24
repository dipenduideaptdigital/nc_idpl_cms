const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const dateTime = (value) => {
  const date = new Date(value);

  return value && Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata'
      }).format(date)
    : '—';
};

const number = (value) => {
  if (!Number.isFinite(value)) {
    throw new Error('Invalid report data');
  }

  return new Intl.NumberFormat('en-IN').format(value);
};

const table = (
  headers,
  rows,
  empty = 'No records found.'
) => `
  <table>
    <thead>
      <tr>
        ${headers.map(
          (header) =>
            `<th scope="col">${escapeHtml(header)}</th>`
        ).join('')}
      </tr>
    </thead>

    <tbody>
      ${rows.length
        ? rows.map(
            (row) => `
              <tr>
                ${row.map(
                  (cell) => `<td>${escapeHtml(cell)}</td>`
                ).join('')}
              </tr>
            `
          ).join('')
        : `
          <tr>
            <td colspan="${headers.length}">
              ${escapeHtml(empty)}
            </td>
          </tr>
        `
      }
    </tbody>
  </table>
`;

export const buildDashboardReportHtml = (report) => {
  const {
    generatedAt,
    metrics,
    statusBreakdown,
    leadTimeline,
    recentEntries,
    activities
  } = report;

  const modules = [
    ['Total Form Entries', 'formEntries'],
    ['Published Projects', 'projects'],
    ['Published Pages', 'pages'],
    ['Published Blogs', 'blogs']
  ];

  const summaryRows = modules.map(([label, key]) => {
    const { count, growth } = metrics[key];

    return [
      label,
      number(count),
      `${growth > 0 ? '+' : ''}${number(growth)}%`
    ];
  });

  const statusRows = [
    [
      'Form Entries',
      'formEntries',
      ['NEW', 'IN_PROGRESS', 'RESOLVED', 'SPAM']
    ],
    [
      'Projects',
      'projects',
      ['DRAFT', 'PUBLISHED', 'ARCHIVED', 'SCHEDULED']
    ],
    [
      'Pages',
      'pages',
      ['DRAFT', 'PUBLISHED', 'ARCHIVED', 'SCHEDULED']
    ],
    [
      'Blogs',
      'blogs',
      ['DRAFT', 'PUBLISHED', 'ARCHIVED', 'SCHEDULED']
    ]
  ].flatMap(([label, key, defaults]) => {
    const counts = statusBreakdown[key];

    const statuses = [
      ...new Set([
        ...defaults,
        ...Object.keys(counts)
      ])
    ];

    return statuses.map((status) => [
      label,
      status.replace(/_/g, ' '),
      number(counts[status] ?? 0)
    ]);
  });

  return `<!doctype html>
<html lang="en">

<head>
  <meta charset="utf-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1"
  >

  <title>NatureCube — CMS Dashboard Report</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background: #f4f4f5;
      color: #18181b;
      font: 14px/1.5 system-ui, sans-serif;
    }

    .report {
      max-width: 860px;
      margin: 24px auto;
      padding: 32px;
      background: white;
      border: 1px solid #e4e4e7;
    }

    .toolbar {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 24px;
    }

    button {
      padding: 10px 16px;
      border: 1px solid #18181b;
      border-radius: 6px;
      background: #18181b;
      color: white;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }

    button:focus-visible {
      outline: 3px solid #71717a;
      outline-offset: 3px;
    }

    header {
      border-bottom: 2px solid #7ba641;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }

    h1 {
      font-size: 28px;
      line-height: 1.2;
      margin: 0 0 8px;
      letter-spacing: -.03em;
    }

    h2 {
      font-size: 16px;
      margin: 24px 0 8px;
      break-after: avoid;
    }

    p {
      margin: 0 0 8px;
      color: #52525b;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }

    th, td {
      padding: 8px 10px;
      border: 1px solid #e4e4e7;
      text-align: left;
      vertical-align: top;
      overflow-wrap: anywhere;
    }

    th {
      background: #f4f4f5;
      font-weight: 600;
    }

    td {
      font-variant-numeric: tabular-nums;
    }

    thead {
      display: table-header-group;
    }

    tr {
      break-inside: avoid;
    }

    @media (max-width: 600px) {
      .report {
        margin: 0;
        padding: 16px;
      }

      th, td {
        padding: 6px;
      }
    }

    @page {
      size: A4;
      margin: 14mm;
    }

    @media print {
      body {
        background: white;
        font-size: 10pt;
      }

      .toolbar {
        display: none;
      }

      .report {
        max-width: none;
        margin: 0;
        padding: 0;
        border: 0;
      }
    }
  </style>
</head>

<body>

  <main class="report">

    <div class="toolbar">
      <button type="button" id="print-report">
        Print / Save as PDF
      </button>
    </div>

    <header>
      <h1>NatureCube CMS — Dashboard Report</h1>

      <p>
        Generated: ${escapeHtml(dateTime(generatedAt))} IST
      </p>

      <p>
        Internal report · All-time summary and recent dashboard activity
      </p>
    </header>

    <h2>Overview</h2>

    ${table(
      ['Metric', 'Count', 'Dashboard Trend'],
      summaryRows
    )}

    <p>
      Trend compares records created this month with
      records created in the previous full month,
      using the existing Dashboard rules.
    </p>

    <p>
      Dashboard periods follow the server calendar.
      Report timestamps are displayed in IST.
    </p>

    <h2>Form Entries</h2>

    ${table(
      ['Metric', 'Count'],
      [
        [
          'Unread Entries',
          number(metrics.unreadInquiries)
        ],
        [
          'New Entries Today',
          number(metrics.newInquiriesToday)
        ]
      ]
    )}

    <h2>Status Breakdown</h2>

    ${table(
      ['Module', 'Status', 'Count'],
      statusRows
    )}

    <h2>Lead Generation — Dashboard 30D Range</h2>

    <p>
      Total entries in this range:
      ${escapeHtml(
        number(
          leadTimeline.reduce(
            (sum, day) => sum + day.count,
            0
          )
        )
      )}.
      Only dates with entries are listed.
    </p>

    ${table(
      ['Date', 'Entries'],
      leadTimeline.map((day) => [
        day.date,
        number(day.count)
      ]),
      'No entries in this range.'
    )}

    <h2>Recent Entries (up to 4)</h2>

    ${table(
      ['Form', 'Status', 'Viewed', 'Submitted (IST)'],
      recentEntries.map((entry) => [
        entry.form?.title || 'Unknown form',
        entry.status,
        entry.isViewed ? 'Yes' : 'No',
        dateTime(entry.createdAt)
      ])
    )}

    <h2>Recent System Activity (up to 10)</h2>

    ${table(
      ['Type', 'Activity', 'Date (IST)'],
      activities.map((item) => [
        item.type,
        item.text,
        dateTime(item.time)
      ])
    )}

  </main>

</body>
</html>`;
};