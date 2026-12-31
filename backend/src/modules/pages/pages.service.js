import { StatusCodes } from "http-status-codes";
import { prisma } from "../../config/db.js";
import { AppError } from "../../shared/errors/AppError.js";
import { generateSlug } from "../../shared/utils/slugify.js";
import { serializePage } from "../../shared/utils/serializePage.js";
import { findMediaById } from "../blogs/blogs.repository.js"; 
import isEqual from "lodash/isEqual.js";
import * as repo from "./pages.repository.js";
import { assertPublishAccess } from "../../shared/utils/publishAccess.js";
import { hasPermission } from "../../shared/utils/permissionPolicy.js";

const MAX_HIERARCHY_DEPTH = 20;

const ensureUniqueSiblingSlug = async (parentId, baseSlug, excludeId = null) => {
  let uniqueSlug = baseSlug;
  let counter = 1;
  while (await repo.checkSiblingSlugExists(parentId, uniqueSlug, excludeId)) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter++;
  }
  return uniqueSlug;
};

const buildFullPath = async (parentId, slug) => {
  if (!parentId) return `/${slug}`;
  
  const parent = await repo.findPageById(parentId);
  if (!parent) throw new AppError("Parent page not found", StatusCodes.NOT_FOUND);
  
  const combined = `${parent.fullPath}/${slug}`;
  return combined.replace(/\/\//g, '/');
};

const assertDescendantPublishAccess = async (pageId, actor) => {
  if (hasPermission(actor, "page.publish")) return;
  const pending = [pageId];
  const seen = new Set(pending);
  while (pending.length) {
    const children = await repo.findActiveChildrenByParentId(pending.pop());
    for (const child of children) {
      if (seen.has(child.id)) continue;
      seen.add(child.id);
      assertPublishAccess(actor, "page.publish", child);
      pending.push(child.id);
    }
  }
};

const cascadeFullPathUpdate = async (parentId, newParentFullPath, actorId) => {
  const children = await repo.findActiveChildrenByParentId(parentId);
  
  for (const child of children) {
    const newFullPath = `${newParentFullPath}/${child.slug}`.replace(/\/\//g, '/');
    
    if (child.publishedAt && newFullPath !== child.fullPath) {
      await repo.createPagePathHistory(child.id, child.fullPath).catch(() => {});
    }
    
    await repo.updatePageWithRevision(child.id, { fullPath: newFullPath, updatedById: actorId }, null, actorId);
    await cascadeFullPathUpdate(child.id, newFullPath, actorId);
  }
};

const validateFeaturedImageAssetMimeType = async (mediaId) => {
  if (!mediaId) return;
  const mediaNodeRecord = await findMediaById(mediaId);
  if (!mediaNodeRecord) {
    throw new AppError("The mapped featured image asset identifier is unavailable or has been removed from media caches.", StatusCodes.BAD_REQUEST);
  }
  if (!mediaNodeRecord.mimeType.startsWith("image/")) {
    throw new AppError("Security layout restriction: Asset format validation failure. Pages featured image assignment explicitly blocks non-image mime types files streams.", StatusCodes.BAD_REQUEST);
  }
};

const validateHierarchy = async (pageId, newParentId) => {
  if (!newParentId) return; 

  if (pageId === newParentId) {
    throw new AppError("A page cannot be its own parent.", StatusCodes.CONFLICT);
  }

  let currentParentId = newParentId;
  let depth = 0;
  const visited = new Set([pageId]);

  while (currentParentId) { 
    if (visited.has(currentParentId)) {
      throw new AppError("Circular dependency detected. You cannot nest a page inside its own descendant.", StatusCodes.CONFLICT);
    }
    
    if (depth >= MAX_HIERARCHY_DEPTH) {
      throw new AppError(`Maximum hierarchy depth of ${MAX_HIERARCHY_DEPTH} reached.`, StatusCodes.BAD_REQUEST);
    }

    visited.add(currentParentId);
    const parentPage = await repo.findPageById(currentParentId);
    currentParentId = parentPage?.parentId || null;
    depth++;
  }
};

const buildFullSnapshot = (page) => ({
  title: page.title,
  slug: page.slug,
  fullPath: page.fullPath,
  excerpt: page.excerpt,
  content: page.content,
  status: page.status,
  template: page.template,
  templateKey: page.templateKey || null,
  templateVersion: page.templateVersion || null,
  
  metaTitle: page.metaTitle,
  metaDescription: page.metaDescription,
  metaKeywords: page.metaKeywords,
  featuredImageId: page.featuredImageId,
  parentId: page.parentId,
  menuOrder: page.menuOrder,
  showInMenu: page.showInMenu,
  includeInSitemap: page.includeInSitemap,
  noIndex: page.noIndex,
  noFollow: page.noFollow,
  canonicalUrl: page.canonicalUrl,
  ogTitle: page.ogTitle,
  ogDescription: page.ogDescription,
  ogImageId: page.ogImageId,
});

export const createNewPage = async (payload, authorId, actor) => {
  assertPublishAccess(actor, "page.publish", payload);
  await validateFeaturedImageAssetMimeType(payload.featuredImageId);
  
  if (payload.parentId) {
    const parentExists = await repo.findPageById(payload.parentId);
    if (!parentExists) throw new AppError("Parent page not found", StatusCodes.NOT_FOUND);
  }

  const baseSlug = payload.slug ? generateSlug(payload.slug) : generateSlug(payload.title);
  const finalSlug = await ensureUniqueSiblingSlug(payload.parentId, baseSlug);
  const finalFullPath = await buildFullPath(payload.parentId, finalSlug);

  if (await repo.checkFullPathExists(finalFullPath)) {
    throw new AppError(`The URL path ${finalFullPath} is already in use.`, StatusCodes.CONFLICT);
  }

  const publishedAt = payload.status === "PUBLISHED" ? new Date() : null;

  const pageData = {
    ...payload,
    slug: finalSlug,
    fullPath: finalFullPath,
    authorId,
    updatedById: authorId,
    publishedAt,
    scheduledUpdateAt: payload.scheduledUpdateAt ? new Date(payload.scheduledUpdateAt) : null,
  };

  try {
    const page = await repo.createPageWithRevision(pageData, authorId);
    return serializePage(page, "admin");
  } catch (error) {
    if (error.code === 'P2002' && error.meta?.target?.includes('fullPath')) {
      throw new AppError("The URL path was just taken by another process. Please try again.", StatusCodes.CONFLICT);
    }
    throw error;
  }
};

export const updateExistingPage = async (id, payload, actorId, actor) => {
  const existingPage = await repo.findPageById(id);
  if (!existingPage) throw new AppError("Page not found", StatusCodes.NOT_FOUND);
  assertPublishAccess(actor, "page.publish", existingPage, payload);

  assertPublishAccess(actor, "page.publish", existingPage, payload);

  if (payload.featuredImageId !== undefined) {
    await validateFeaturedImageAssetMimeType(payload.featuredImageId);
  }

  if (payload.parentId !== undefined) {
    await validateHierarchy(id, payload.parentId);
  }

  if (existingPage.status === "PUBLISHED" && payload.scheduledUpdateAt) {
    const futureData = { ...payload };
    delete futureData.scheduledUpdateAt;

    const updateData = {
      scheduledUpdateAt: new Date(payload.scheduledUpdateAt),
      scheduledUpdateData: futureData,
      updatedById: actorId
    };

    const updatedPage = await repo.updatePageWithRevision(id, updateData, null, actorId);
    return serializePage(updatedPage, "admin");
  }

  // ==== NORMAL UPDATE LOGIC ====
  const updateData = { updatedById: actorId };
  const allowedFields = [
    "title", "excerpt", "content", "status", "template", 
    "metaTitle", "metaDescription", "metaKeywords", "featuredImageId",
    "parentId", "menuOrder", "showInMenu", "includeInSitemap", "noIndex",
    "noFollow", "canonicalUrl", "ogTitle", "ogDescription", "ogImageId",
    "templateKey", "templateVersion", "scheduledUpdateAt"
  ];
  
  allowedFields.forEach(field => {
    if (payload[field] !== undefined) updateData[field] = payload[field];
  });

  if (payload.scheduledUpdateData === null || payload.scheduledUpdateAt === null) {
    updateData.scheduledUpdateData = null;
    updateData.scheduledUpdateAt = null;
  }

  const parentIdChanged = payload.parentId !== undefined && payload.parentId !== existingPage.parentId;
  const slugExplicitlyChanged = payload.slug !== undefined && payload.slug !== existingPage.slug;
  const titleChanged = payload.title !== undefined && payload.title !== existingPage.title && !existingPage.publishedAt;

  if (slugExplicitlyChanged || parentIdChanged || titleChanged) {
    const slugSource = payload.slug !== undefined ? payload.slug : (payload.title || existingPage.title);
    const targetParentId = payload.parentId !== undefined ? payload.parentId : existingPage.parentId;

    updateData.slug = await ensureUniqueSiblingSlug(targetParentId, generateSlug(slugSource), id);
    updateData.fullPath = await buildFullPath(targetParentId, updateData.slug);

    if (updateData.fullPath !== existingPage.fullPath) {
      await assertDescendantPublishAccess(id, actor);
    }

    if (await repo.checkFullPathExists(updateData.fullPath, id)) {
      throw new AppError(`The URL path ${updateData.fullPath} is already in use.`, StatusCodes.CONFLICT);
    }
    
    if (existingPage.publishedAt && updateData.fullPath !== existingPage.fullPath) {
      await repo.createPagePathHistory(id, existingPage.fullPath).catch(() => {});
    }
  }

  if (payload.status === "PUBLISHED" && existingPage.status !== "PUBLISHED") {
    updateData.publishedAt = new Date();
  } else if (existingPage.status === "PUBLISHED") {
    updateData.publishedAt = existingPage.publishedAt; 
  }

  const stateToCompare = { ...existingPage, ...updateData };
  const existingSnapshot = buildFullSnapshot(existingPage);
  const proposedSnapshot = buildFullSnapshot(stateToCompare);
  
  const newSnapshot = !isEqual(existingSnapshot, proposedSnapshot) ? proposedSnapshot : null;

  const updatedPage = await repo.updatePageWithRevision(id, updateData, newSnapshot, actorId);

  if (updateData.fullPath && updateData.fullPath !== existingPage.fullPath) {
    await cascadeFullPathUpdate(id, updateData.fullPath, actorId);
  }

  return serializePage(updatedPage, "admin");
};

export const duplicatePageDeep = async (originalId, actorId, newParentId = undefined, isRootCall = true) => {
  const original = await repo.findPageById(originalId);
  if (!original) throw new AppError("Original page not found", StatusCodes.NOT_FOUND);

  const targetParentId = newParentId !== undefined ? newParentId : original.parentId;
  const clonedTitle = isRootCall ? `${original.title} (Copy)` : original.title;
  
  const baseSlug = generateSlug(clonedTitle);
  const finalSlug = await ensureUniqueSiblingSlug(targetParentId, baseSlug);
  const finalFullPath = await buildFullPath(targetParentId, finalSlug);

  const pageData = {
    title: clonedTitle,
    slug: finalSlug,
    fullPath: finalFullPath,
    excerpt: original.excerpt,
    content: structuredClone(original.content),
    status: "DRAFT",
    template: original.template,
    templateKey: original.templateKey || null,
    templateVersion: original.templateVersion || null,
    
    metaTitle: original.metaTitle,
    metaDescription: original.metaDescription,
    metaKeywords: original.metaKeywords,
    featuredImageId: original.featuredImageId,
    parentId: targetParentId,
    menuOrder: original.menuOrder,
    showInMenu: original.showInMenu,
    includeInSitemap: original.includeInSitemap,
    noIndex: original.noIndex,
    noFollow: original.noFollow,
    canonicalUrl: original.canonicalUrl,
    ogTitle: original.ogTitle,
    ogDescription: original.ogDescription,
    ogImageId: original.ogImageId,
    authorId: actorId,
    updatedById: actorId,
    publishedAt: null,
  };

  const newPage = await repo.createPageWithRevision(pageData, actorId);

  const children = await repo.findActiveChildrenByParentId(originalId);
  if (children.length > 0) {
    await Promise.all(
      children.map(child => duplicatePageDeep(child.id, actorId, newPage.id, false))
    );
  }

  return isRootCall ? serializePage(newPage, "admin") : newPage;
};

export const duplicatePage = async (originalId, actorId) => {
  return await duplicatePageDeep(originalId, actorId);
};

export const deletePage = async (id, actorId) => {
  const page = await repo.findPageById(id);
  if (!page) throw new AppError("Page not found", StatusCodes.NOT_FOUND);

  const hasChildren = await repo.hasActiveChildren(id);
  if (hasChildren) {
    throw new AppError(
      "Cannot delete this page because it has active child pages. Please delete or reassign the children first.", 
      StatusCodes.CONFLICT
    );
  }

  return await repo.softDeletePage(page, actorId); 
};

export const permanentlyDeleteTrashedPages = async (ids) => {
  const uniqueIds = [...new Set(ids)];

  if (uniqueIds.length === 0) {
    throw new AppError(
      "No pages selected.",
      StatusCodes.BAD_REQUEST
    );
  }

  try {
    return await repo.permanentlyDeleteTrashedPages(uniqueIds);

  } catch (err) {
    if (err.code === "P2034") {
      throw new AppError(
        "Another update is in progress. Refresh and try again.",
        StatusCodes.CONFLICT
      );
    }

    throw err;
  }
};

export const getPagesList = async (query, context = "admin") => {
  const { page, limit, ...filters } = query;
  const skip = (page - 1) * limit;
  const includeParams = context === "public"
    ? repo.PAGES_PUBLIC_INCLUDE
    : repo.PAGES_ADMIN_INCLUDE;
  const { pages, total } = await repo.findPagesList(
    { skip, take: limit, ...filters },
    includeParams
  );
  
  return {
    data: pages.map(p => serializePage(p, context)),
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};

export const getAdminPageTree = async () => {
  return await repo.buildPageTree(false, false); 
};

export const getPublicMenuTree = async () => {
  return await repo.buildPageTree(true, true); 
};

export const getPublicPageByPath = async (fullPath) => {
  const formattedPath = fullPath.startsWith('/') ? fullPath : `/${fullPath}`;
  const page = await repo.findPageByFullPath(formattedPath);
  
  if (!page || page.status !== "PUBLISHED") {
    throw new AppError("Page not found", StatusCodes.NOT_FOUND);
  }

  const breadcrumbs = await repo.getPageBreadcrumbs(page.id);
  return { 
    ...serializePage(page, "public"), 
    breadcrumbs 
  };
};

export const getPageRevisionsList = async (pageId) => {
  const existingPage = await repo.findPageById(pageId);
  if (!existingPage) throw new AppError("Target component engine context invalid", StatusCodes.NOT_FOUND);
  return await repo.findPageRevisionHistory(pageId);
};

export const getSinglePageRevision = async (pageId, revisionId) => {
  const revision = await repo.findPageRevisionById(pageId, revisionId);
  if (!revision) throw new AppError("Targeted archival system revision log mismatch", StatusCodes.NOT_FOUND);
  return revision;
};

export const restorePageToRevision = async (pageId, revisionId, actorId, actor) => {
  const existingPage = await repo.findPageById(pageId);
  if (!existingPage) throw new AppError("Living system data engine targeted contextual reference missing", StatusCodes.NOT_FOUND);

  const historicRevision = await repo.findPageRevisionById(pageId, revisionId);
  if (!historicRevision) throw new AppError("Requested processing change checkpoint parameters validation failed", StatusCodes.NOT_FOUND);

  const snapshotToRestore = historicRevision.snapshot;
  assertPublishAccess(actor, "page.publish", existingPage, snapshotToRestore);

  if (snapshotToRestore.fullPath !== existingPage.fullPath) {
    await assertDescendantPublishAccess(pageId, actor);
    const isPathTaken = await repo.checkFullPathExists(snapshotToRestore.fullPath, pageId);
    if (isPathTaken) {
      throw new AppError(
        `Restoration aborted: The architectural path structure '${snapshotToRestore.fullPath}' was claimed by another active process.`, 
        StatusCodes.CONFLICT
      );
    }
  }

  const restoredPage = await repo.restorePageContentSnapshot(pageId, snapshotToRestore, actorId);

  if (snapshotToRestore.fullPath !== existingPage.fullPath) {
    await cascadeFullPathUpdate(pageId, snapshotToRestore.fullPath, actorId);
  }

  return serializePage(restoredPage, "admin");
};

export const restoreTrashedPage = async (id, actorId) => {
  try {
    return await prisma.$transaction(async (tx) => {
      const page = await tx.page.findFirst({
        where: { id, deletedAt: { not: null } },
        select: { id: true, slug: true, parentId: true }
      });

      if (!page) {
        throw new AppError("Trashed page not found.", StatusCodes.NOT_FOUND);
      }

      const slug = page.slug.replace(/__deleted__\d+$/, "");
      if (!slug) {
        throw new AppError("Original page slug is unavailable.", StatusCodes.CONFLICT);
      }

      let parentPath = "";
      if (page.parentId) {
        const parent = await tx.page.findFirst({
          where: { id: page.parentId, deletedAt: null },
          select: { fullPath: true }
        });

        if (!parent) {
          throw new AppError("Restore the parent page first.", StatusCodes.CONFLICT);
        }
        parentPath = parent.fullPath;
      }

      const fullPath = `${parentPath}/${slug}`.replace(/\/{2,}/g, "/");

      const conflict = await tx.page.findFirst({
        where: {
          id: { not: id },
          OR: [
            { fullPath },
            { parentId: page.parentId, slug, deletedAt: null }
          ]
        },
        select: { id: true }
      });

      if (conflict) {
        throw new AppError("The original page URL is already in use. Resolve the URL conflict before restoring.", StatusCodes.CONFLICT);
      }

      const restored = await tx.page.updateMany({
        where: { id, deletedAt: { not: null } },
        data: {
          slug,
          fullPath,
          deletedAt: null,
          status: "DRAFT",
          scheduledUpdateAt: null,
          updatedById: actorId
        }
      });

      if (restored.count !== 1) {
        throw new AppError("The page is no longer in Trash.", StatusCodes.CONFLICT);
      }

      await tx.pagePreviewToken.deleteMany({ where: { pageId: id } });

      return { id, slug, fullPath, status: "DRAFT", deletedAt: null };
    }, { isolationLevel: "Serializable" });
  } catch (error) {
    if (error.code === "P2002") {
      throw new AppError("The original page URL is already in use.", StatusCodes.CONFLICT);
    }
    if (error.code === "P2034") {
      throw new AppError("Another change is in progress. Please try again.", StatusCodes.CONFLICT);
    }
    throw error;
  }
};