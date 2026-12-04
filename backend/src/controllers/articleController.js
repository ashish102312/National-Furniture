import {
  createArticle,
  deleteArticle,
  findArticleBySlug,
  listArticles,
  updateArticle,
} from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { slugify } from '../utils/slugify.js';

export async function getArticles(_req, res, next) {
  try {
    const articles = await listArticles({ includeUnpublished: false });
    return sendSuccess(res, articles, 'Articles fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function getArticleBySlug(req, res, next) {
  try {
    const article = await findArticleBySlug(req.params.slug, { includeUnpublished: false });
    if (!article) {
      return sendError(res, 'Article not found.', 404);
    }
    return sendSuccess(res, article, 'Article fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminGetArticles(_req, res, next) {
  try {
    const articles = await listArticles({ includeUnpublished: true });
    return sendSuccess(res, articles, 'Admin articles fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateArticle(req, res, next) {
  try {
    const body = req.validatedBody;
    const created = await createArticle({
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.title),
    });
    return sendSuccess(res, created, 'Article created successfully.', 201);
  } catch (err) {
    return next(err);
  }
}

export async function adminUpdateArticle(req, res, next) {
  try {
    const body = req.validatedBody;
    const updated = await updateArticle(req.params.id, {
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.title),
    });
    if (!updated) {
      return sendError(res, 'Article not found.', 404);
    }
    return sendSuccess(res, updated, 'Article updated successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminDeleteArticle(req, res, next) {
  try {
    const removed = await deleteArticle(req.params.id);
    if (!removed) {
      return sendError(res, 'Article not found.', 404);
    }
    return sendSuccess(res, removed, 'Article deleted successfully.');
  } catch (err) {
    return next(err);
  }
}
