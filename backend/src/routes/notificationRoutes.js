import { Router } from 'express';
import {
  adminCreateCampaign,
  adminListCampaigns,
  getNotifications,
  getPreferences,
  markAllNotificationsRead,
  markNotificationRead,
  updatePreferences,
} from '../controllers/notificationController.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

// Customer / public notification inbox & preferences
router.get('/notifications', getNotifications);
router.patch('/notifications/read-all', markAllNotificationsRead);
router.patch('/notifications/:id/read', markNotificationRead);
router.get('/notification-preferences', getPreferences);
router.patch('/notification-preferences', updatePreferences);

// Admin notification management
router.get('/admin/notifications/campaigns', requireAdmin, adminListCampaigns);
router.post('/admin/notifications/campaigns', requireAdmin, adminCreateCampaign);

export default router;
