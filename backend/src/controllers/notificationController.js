import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { isMongoConnected } from '../config/db.js';
import Notification from '../models/Notification.js';
import NotificationPreference from '../models/NotificationPreference.js';
import NotificationCampaign from '../models/NotificationCampaign.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

const DEFAULT_NOTIFICATIONS = [
  {
    _id: 'notif-1',
    recipientKey: 'public',
    type: 'admin.announcement.published',
    category: 'announcement',
    title: 'EXTRA10K Privilege Active',
    body: 'Save up to ₹10,000 on bespoke teak orders using code EXTRA10K.',
    link: '/furniture',
    priority: 'normal',
    read: false,
    idempotencyKey: 'seed:extra10k',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'notif-2',
    recipientKey: 'public',
    type: 'admin.announcement.published',
    category: 'announcement',
    title: 'Deccan Atelier Editions',
    body: 'Explore our latest solid-wood dining monoliths & Italian leather suites.',
    link: '/collections',
    priority: 'normal',
    read: false,
    idempotencyKey: 'seed:deccan',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'notif-3',
    recipientKey: 'public',
    type: 'admin.announcement.published',
    category: 'announcement',
    title: 'Bengaluru Turnkey Cost Estimator Live',
    body: 'Calculate residential & commercial fit-out budgets in seconds.',
    link: '/design-services#cost-estimator',
    priority: 'normal',
    read: false,
    idempotencyKey: 'seed:estimator',
    createdAt: new Date().toISOString(),
  },
];

// In-memory store for dev fallback when MongoDB is not connected
const memStore = {
  notifications: [...DEFAULT_NOTIFICATIONS],
  preferences: {
    channels: { in_app: true, email: true, sms: false },
    categories: { order_updates: true, security: true, announcements: true, marketing: false },
  },
  campaigns: [],
};

function sanitizeInternalLink(link = '/furniture') {
  const trimmed = String(link || '/furniture').trim();
  return trimmed.startsWith('/') ? trimmed : '/furniture';
}

export async function createEventNotification({
  recipientKey = 'public',
  type,
  category = 'transactional',
  title,
  body,
  link = '/furniture',
  idempotencyKey,
}) {
  const safeLink = sanitizeInternalLink(link);
  if (isMongoConnected()) {
    if (idempotencyKey) {
      const existing = await Notification.findOne({ idempotencyKey }).lean();
      if (existing) return existing;
    }
    return Notification.create({
      recipientKey,
      type,
      category,
      title,
      body,
      link: safeLink,
      idempotencyKey,
    });
  }

  if (idempotencyKey && memStore.notifications.some((n) => n.idempotencyKey === idempotencyKey)) {
    return memStore.notifications.find((n) => n.idempotencyKey === idempotencyKey);
  }
  const created = {
    _id: `notif-${crypto.randomBytes(6).toString('hex')}`,
    recipientKey,
    type,
    category,
    title,
    body,
    link: safeLink,
    priority: 'normal',
    read: false,
    idempotencyKey,
    createdAt: new Date().toISOString(),
  };
  memStore.notifications.unshift(created);
  return created;
}

function isAdminRequest(req) {
  try {
    const authHeader = req.headers?.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) return false;
    const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
    const decoded = jwt.verify(token, secret);
    return Boolean(decoded?.sub && ['admin', 'superadmin'].includes(decoded.role));
  } catch {
    return false;
  }
}

export async function getNotifications(req, res, next) {
  try {
    const includeAdmin = isAdminRequest(req);
    const allowedKeys = includeAdmin ? ['public', 'admin'] : ['public'];
    let items = [];
    if (isMongoConnected()) {
      const count = await Notification.countDocuments();
      if (count === 0) {
        await Notification.insertMany(
          DEFAULT_NOTIFICATIONS.map(({ _id, ...rest }) => rest),
          { ordered: false }
        ).catch(() => {});
      }
      items = await Notification.find({ recipientKey: { $in: allowedKeys } })
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();
    } else {
      items = memStore.notifications
        .filter((n) => allowedKeys.includes(n.recipientKey || 'public'))
        .slice(0, 20);
    }

    const unreadCount = items.filter((n) => !n.read).length;
    return sendSuccess(res, { items, unreadCount }, 'Notifications fetched.');
  } catch (err) {
    return next(err);
  }
}

export async function markNotificationRead(req, res, next) {
  try {
    const { id } = req.params;
    if (isMongoConnected()) {
      const updated = await Notification.findByIdAndUpdate(
        id,
        { read: true, readAt: new Date() },
        { new: true }
      ).lean();
      if (!updated) return sendError(res, 'Notification not found.', 404);
      return sendSuccess(res, updated, 'Notification marked as read.');
    }
    const item = memStore.notifications.find((n) => String(n._id) === String(id));
    if (!item) return sendError(res, 'Notification not found.', 404);
    item.read = true;
    item.readAt = new Date().toISOString();
    return sendSuccess(res, item, 'Notification marked as read.');
  } catch (err) {
    return next(err);
  }
}

export async function markAllNotificationsRead(_req, res, next) {
  try {
    if (isMongoConnected()) {
      await Notification.updateMany({ recipientKey: 'public', read: false }, { read: true, readAt: new Date() });
    } else {
      memStore.notifications.forEach((n) => {
        n.read = true;
      });
    }
    return sendSuccess(res, { unreadCount: 0 }, 'All notifications marked as read.');
  } catch (err) {
    return next(err);
  }
}

export async function getPreferences(_req, res, next) {
  try {
    if (isMongoConnected()) {
      let pref = await NotificationPreference.findOne({ recipientKey: 'public' }).lean();
      if (!pref) {
        pref = await NotificationPreference.create({ recipientKey: 'public' });
      }
      return sendSuccess(res, pref, 'Preferences fetched.');
    }
    return sendSuccess(res, memStore.preferences, 'Preferences fetched.');
  } catch (err) {
    return next(err);
  }
}

export async function updatePreferences(req, res, next) {
  try {
    const schema = z.object({
      channels: z
        .object({
          in_app: z.boolean().optional(),
          email: z.boolean().optional(),
          sms: z.boolean().optional(),
        })
        .optional(),
      categories: z
        .object({
          order_updates: z.boolean().optional(),
          announcements: z.boolean().optional(),
          marketing: z.boolean().optional(),
        })
        .optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return sendError(res, 'Invalid preferences payload.', 400);

    if (isMongoConnected()) {
      const updated = await NotificationPreference.findOneAndUpdate(
        { recipientKey: 'public' },
        { $set: parsed.data },
        { new: true, upsert: true }
      ).lean();
      return sendSuccess(res, updated, 'Notification preferences updated.');
    }

    if (parsed.data.channels) {
      memStore.preferences.channels = { ...memStore.preferences.channels, ...parsed.data.channels };
    }
    if (parsed.data.categories) {
      memStore.preferences.categories = {
        ...memStore.preferences.categories,
        ...parsed.data.categories,
      };
    }
    return sendSuccess(res, memStore.preferences, 'Notification preferences updated.');
  } catch (err) {
    return next(err);
  }
}

export async function adminListCampaigns(_req, res, next) {
  try {
    if (isMongoConnected()) {
      const campaigns = await NotificationCampaign.find().sort({ createdAt: -1 }).lean();
      return sendSuccess(res, campaigns, 'Campaigns fetched.');
    }
    return sendSuccess(res, memStore.campaigns, 'Campaigns fetched.');
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateCampaign(req, res, next) {
  try {
    const schema = z.object({
      name: z.string().trim().min(2).max(140),
      category: z.enum(['announcement', 'marketing', 'transactional']).default('announcement'),
      title: z.string().trim().min(2).max(160),
      body: z.string().trim().min(4).max(500),
      link: z.string().trim().optional().default('/furniture'),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, parsed.error.issues[0]?.message || 'Invalid campaign payload.', 400);
    }

    const safeLink = sanitizeInternalLink(parsed.data.link);
    let campaign;
    if (isMongoConnected()) {
      campaign = await NotificationCampaign.create({
        ...parsed.data,
        link: safeLink,
        status: 'published',
        createdBy: req.admin?.email || 'admin',
      });
    } else {
      campaign = {
        _id: `camp-${crypto.randomBytes(6).toString('hex')}`,
        ...parsed.data,
        link: safeLink,
        status: 'published',
        createdBy: req.admin?.email || 'admin',
        publishedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      memStore.campaigns.unshift(campaign);
    }

    await createEventNotification({
      type: 'admin.announcement.published',
      category: parsed.data.category,
      title: parsed.data.title,
      body: parsed.data.body,
      link: safeLink,
      idempotencyKey: `campaign:${campaign._id}`,
    });

    return sendSuccess(res, campaign, 'Notification campaign published.', 201);
  } catch (err) {
    return next(err);
  }
}
