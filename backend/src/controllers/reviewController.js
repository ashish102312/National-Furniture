import { Review } from '../models/Review.js';
import { isMongoConnected } from '../config/db.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

const memReviews = [];

export async function getProductReviews(req, res, next) {
  try {
    const { slug } = req.params;
    const reviews = isMongoConnected()
      ? await Review.find({ productSlug: slug }).sort({ createdAt: -1 }).limit(50).lean()
      : memReviews.filter((r) => r.productSlug === slug);

    const count = reviews.length;
    const avgRating = count
      ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1))
      : 0;

    return sendSuccess(res, { reviews, count, avgRating });
  } catch (err) {
    return next(err);
  }
}

export async function createProductReview(req, res, next) {
  try {
    const { slug } = req.params;
    const { authorName, rating, comment } = req.body || {};
    if (!authorName?.trim() || !comment?.trim() || !rating) {
      return sendError(res, 'Name, rating, and review comment are required.', 400);
    }

    const numRating = Math.min(5, Math.max(1, Number(rating) || 5));
    const doc = {
      productSlug: slug,
      authorName: authorName.trim(),
      rating: numRating,
      comment: comment.trim(),
    };

    let created;
    if (isMongoConnected()) {
      created = await Review.create(doc);
    } else {
      created = { ...doc, _id: `rev-${Date.now()}`, createdAt: new Date().toISOString() };
      memReviews.unshift(created);
    }

    return sendSuccess(res, created, 'Thank you for your review.', 201);
  } catch (err) {
    return next(err);
  }
}
