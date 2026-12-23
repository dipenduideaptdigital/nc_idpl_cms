import * as repository from "./projects.repository.js";
import { AppError } from "../../shared/errors/AppError.js";
import { generateSlug } from "../../shared/utils/slugify.js"; 
import { prisma } from "../../config/db.js";

const resolveImageId = async (imageUrlOrId) => {
  if (!imageUrlOrId || imageUrlOrId.trim() === "") return null;

  if (!imageUrlOrId.includes("/")) {
    const media = await prisma.media.findUnique({
      where: { id: imageUrlOrId },
      select: { id: true },
    });

    if (!media) {
      throw new AppError("Invalid image ID", 400);
    }

    return media.id;
  } 

  try {
    let media = await prisma.media.findFirst({
      where: { url: imageUrlOrId }
    });
    if (media) return media.id;

    if (imageUrlOrId.startsWith("http")) {
      const urlObj = new URL(imageUrlOrId);
      media = await prisma.media.findFirst({
        where: { url: urlObj.pathname }
      });
      if (media) return media.id;
    }
    
    return null;
  } catch (error) {
    return null;
  }
};

const toProjectSlug = (value) => {
  const slug = generateSlug(value)
    .replace(/\/+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!slug) {
    throw new AppError("Enter a valid URL slug using letters or numbers", 400);
  }
  return slug;
};

const isSlugAvailable = async (slug, projectId, db) => {
  const current = await repository.findBySlug(slug, db);
  if (current && current.id !== projectId) return false;
  const history = await repository.findSlugHistory(slug, db);
  return !history || history.projectId === projectId;
};

const withSlugTransaction = async (work) => {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await prisma.$transaction(work, { isolationLevel: "Serializable" });
    } catch (error) {
      if (error.code === "P2034" && attempt < 2) continue;
      if (error.code === "P2002" || error.code === "P2034") {
        throw new AppError("Project URL conflict. Please retry or choose another slug.", 409);
      }
      throw error;
    }
  }
};

export const createProject = async (data) => {
  const projectData = { ...data };
  const customSlug = Boolean(data.slug);
  const baseSlug = toProjectSlug(data.slug || data.title);
  projectData.featuredImageId = await resolveImageId(data.featuredImageId);
  projectData.heroImageId = await resolveImageId(data.heroImageId);

  return withSlugTransaction(async (tx) => {
    let slug = baseSlug;
    let suffix = 2;
    while (!(await isSlugAvailable(slug, null, tx))) {
      if (customSlug || suffix > 100) {
        throw new AppError("This slug is already in use. Choose another project URL.", 409);
      }
      const ending = `-${suffix++}`;
      slug = `${baseSlug.slice(0, 150 - ending.length).replace(/-+$/, '')}${ending}`;
    }
    return repository.create({ ...projectData, slug }, tx);
  });
};

export const getProjects = async (query) => {
  const { page, limit, search, category, status, sortBy, sortOrder } = query;
  const skip = (page - 1) * limit;

  const where = {};
  if (status) where.status = status;
  if (category && category !== 'All') where.category = category;
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { location: { contains: search } },
      { category: { contains: search } }
    ];
  }

  const orderBy = { [sortBy]: sortOrder };
  const { projects, total } = await repository.findAll({ skip, take: limit, where, orderBy });

  return {
    projects,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
  };
};

export const getProjectById = async (id) => {
  const project = await repository.findById(id);
  if (!project) throw new AppError("Project not found", 404);
  return project;
};

export const getProjectBySlug = async (slug) => {
  const project = await repository.findBySlug(slug)
    || await repository.findProjectByOldSlug(slug);
  if (!project) throw new AppError("Project not found", 404);
  return project;
};

export const updateProject = async (id, data) => {
  await getProjectById(id);
  const projectData = { ...data };

  if (Object.prototype.hasOwnProperty.call(data, "featuredImageId")) {
    projectData.featuredImageId = await resolveImageId(data.featuredImageId);
  }
  if (Object.prototype.hasOwnProperty.call(data, "heroImageId")) {
    projectData.heroImageId = await resolveImageId(data.heroImageId);
  }

  return withSlugTransaction(async (tx) => {
    const current = await repository.findById(id, tx);
    if (!current) throw new AppError("Project not found", 404);
    const updateData = { ...projectData };

    if (updateData.slug !== undefined) {
      const nextSlug = updateData.slug === current.slug
        ? current.slug
        : toProjectSlug(updateData.slug);

      if (nextSlug !== current.slug) {
        if (!(await isSlugAvailable(nextSlug, id, tx))) {
          throw new AppError("This slug is already in use by another project", 409);
        }
        await repository.removeOwnSlugHistory(id, nextSlug, tx);
        await repository.rememberSlug(id, current.slug, tx);
        updateData.slug = nextSlug;
      } else {
        delete updateData.slug;
      }
    }

    return repository.update(id, updateData, tx);
  });
};

export const deleteProject = async (id) => {
  await getProjectById(id); 
  return repository.deleteById(id);
};