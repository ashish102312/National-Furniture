import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
  adminCreateCoupon,
  adminListCoupons,
  adminToggleCoupon,
  validateCoupon,
} from '../controllers/couponController.js';

const router = Router();

router.post('/coupons/validate', validateCoupon);
router.get('/admin/coupons', requireAdmin, adminListCoupons);
router.post('/admin/coupons', requireAdmin, adminCreateCoupon);
router.patch('/admin/coupons/:id', requireAdmin, adminToggleCoupon);

export default router;
