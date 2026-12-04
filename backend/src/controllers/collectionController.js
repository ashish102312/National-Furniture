import {
  createCollection,
  deleteCollection,
  listCollections,
  updateCollection,
} from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { slugify } from '../utils/slugify.js';

export async function getCollections(_req, res, next) {
  try {
    const collections = await listCollections({ includeUnpublished: false });
    return sendSuccess(res, collections, 'Collections fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminGetCollections(_req, res, next) {
  try {
    const collections = await listCollections({ includeUnpublished: true });
    return sendSuccess(res, collections, 'Admin collections fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateCollection(req, res, next) {
  try {
    const body = req.validatedBody;
    const created = await createCollection({
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.title),
    });
    return sendSuccess(res, created, 'Collection created successfully.', 201);
  } catch (err) {
    return next(err);
  }
}

export async function adminUpdateCollection(req, res, next) {
  try {
    const body = req.validatedBody;
    const updated = await updateCollection(req.params.id, {
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.title),
    });
    if (!updated) {
      return sendError(res, 'Collection not found.', 404);
    }
    return sendSuccess(res, updated, 'Collection updated successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminDeleteCollection(req, res, next) {
  try {
    const removed = await deleteCollection(req.params.id);
    if (!removed) {
      return sendError(res, 'Collection not found.', 404);
    }
    return sendSuccess(res, removed, 'Collection deleted successfully.');
  } catch (err) {
    return next(err);
  }
}
