import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { slugify } from '../utils/slugify.js';

export async function getCategories(_req, res, next) {
  try {
    const categories = await listCategories({ includeInactive: false });
    return sendSuccess(res, categories, 'Categories fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminGetCategories(_req, res, next) {
  try {
    const categories = await listCategories({ includeInactive: true });
    return sendSuccess(res, categories, 'Admin categories fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateCategory(req, res, next) {
  try {
    const body = req.validatedBody;
    const payload = {
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.name),
    };
    const created = await createCategory(payload);
    return sendSuccess(res, created, 'Category created successfully.', 201);
  } catch (err) {
    return next(err);
  }
}

export async function adminUpdateCategory(req, res, next) {
  try {
    const body = req.validatedBody;
    const payload = {
      ...body,
      slug: body.slug ? slugify(body.slug) : slugify(body.name),
    };
    const updated = await updateCategory(req.params.id, payload);
    if (!updated) {
      return sendError(res, 'Category not found.', 404);
    }
    return sendSuccess(res, updated, 'Category updated successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminDeleteCategory(req, res, next) {
  try {
    const removed = await deleteCategory(req.params.id);
    if (!removed) {
      return sendError(res, 'Category not found.', 404);
    }
    return sendSuccess(res, removed, 'Category deleted successfully.');
  } catch (err) {
    return next(err);
  }
}
