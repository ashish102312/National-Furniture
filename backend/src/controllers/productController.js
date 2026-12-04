import {
  createProduct,
  deleteProduct,
  findProductBySlug,
  listProducts,
  updateProduct,
} from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { slugify } from '../utils/slugify.js';

function normalizeProductBody(body) {
  return {
    ...body,
    slug: body.slug ? slugify(body.slug) : slugify(body.name),
    sku: body.sku.toUpperCase(),
    price: body.price === '' || body.price === undefined ? null : body.price,
    compareAtPrice:
      body.compareAtPrice === '' || body.compareAtPrice === undefined ? null : body.compareAtPrice,
  };
}

export async function getProducts(req, res, next) {
  try {
    const { category, collection, search, featured, stockStatus, sort, page, limit } = req.query;
    const data = await listProducts({
      category,
      collection,
      search,
      featured,
      stockStatus,
      sort,
      page,
      limit,
      includeInactive: false,
    });
    return sendSuccess(res, data, 'Products fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function getFeaturedProducts(req, res, next) {
  try {
    const limit = Number(req.query.limit) || 6;
    const data = await listProducts({
      featured: true,
      sort: 'sortOrder',
      page: 1,
      limit,
      includeInactive: false,
    });
    return sendSuccess(res, data.items, 'Featured products fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function getProductBySlug(req, res, next) {
  try {
    const product = await findProductBySlug(req.params.slug, { includeInactive: false });
    if (!product) {
      return sendError(res, 'Product not found.', 404);
    }
    return sendSuccess(res, product, 'Product fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminGetProducts(req, res, next) {
  try {
    const { category, search, sort, page = 1, limit = 50 } = req.query;
    const data = await listProducts({
      category,
      search,
      sort,
      page,
      limit,
      includeInactive: true,
    });
    return sendSuccess(res, data, 'Admin products fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateProduct(req, res, next) {
  try {
    const payload = normalizeProductBody(req.validatedBody);
    const created = await createProduct(payload);
    return sendSuccess(res, created, 'Product created successfully.', 201);
  } catch (err) {
    return next(err);
  }
}

export async function adminUpdateProduct(req, res, next) {
  try {
    const payload = normalizeProductBody(req.validatedBody);
    const updated = await updateProduct(req.params.id, payload);
    if (!updated) {
      return sendError(res, 'Product not found.', 404);
    }
    return sendSuccess(res, updated, 'Product updated successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminDeleteProduct(req, res, next) {
  try {
    const removed = await deleteProduct(req.params.id);
    if (!removed) {
      return sendError(res, 'Product not found.', 404);
    }
    return sendSuccess(res, removed, 'Product deleted successfully.');
  } catch (err) {
    return next(err);
  }
}
