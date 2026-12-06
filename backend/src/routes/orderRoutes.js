import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
  adminGetOrders,
  adminUpdateOrderStatus,
  createOrder,
} from '../controllers/orderController.js';

const router = Router();

router.post('/orders', createOrder);
router.get('/admin/orders', requireAdmin, adminGetOrders);
router.patch('/admin/orders/:orderId', requireAdmin, adminUpdateOrderStatus);

export default router;
