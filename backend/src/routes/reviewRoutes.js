import { Router } from 'express';
import { createProductReview, getProductReviews } from '../controllers/reviewController.js';

const router = Router();

router.get('/products/:slug/reviews', getProductReviews);
router.post('/products/:slug/reviews', createProductReview);

export default router;
