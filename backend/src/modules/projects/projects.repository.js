import { prisma } from "../../config/db.js";

export const create = async (data, db = prisma) => {
  return db.project.create({ data });
};

export const findAll = async ({ skip, take, where, orderBy }) => {
  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      skip,
      take,
      where,
      orderBy,
      include: { featuredImage: true, heroImage: true }
    }),
    prisma.project.count({ where })
  ]);
  return { projects, total };
};

export const findById = async (id, db = prisma) => {
  return db.project.findUnique({
    where: { id },
    include: { featuredImage: true, heroImage: true }
  });
};

export const findBySlug = async (slug, db = prisma) => {
  return db.project.findUnique({
    where: { slug },
    include: { featuredImage: true, heroImage: true }
  });
};

export const update = async (id, data, db = prisma) => {
  return db.project.update({
    where: { id },
    data
  });
};

export const findSlugHistory = (oldSlug, db = prisma) =>
  db.projectSlugHistory.findUnique({ where: { oldSlug } });

export const findProjectByOldSlug = async (oldSlug) => {
  const history = await prisma.projectSlugHistory.findUnique({
    where: { oldSlug },
    include: {
      project: { include: { featuredImage: true, heroImage: true } }
    }
  });
  return history?.project ?? null;
};

export const rememberSlug = (projectId, oldSlug, db = prisma) =>
  db.projectSlugHistory.create({ data: { projectId, oldSlug } });

export const removeOwnSlugHistory = (projectId, oldSlug, db = prisma) =>
  db.projectSlugHistory.deleteMany({ where: { projectId, oldSlug } });

export const deleteById = async (id) => {
  return prisma.project.delete({
    where: { id }
  });
};