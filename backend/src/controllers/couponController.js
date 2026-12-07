import { Coupon } from '../models/Coupon.js';
import { isMongoConnected } from '../config/db.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

const memCoupons = [
  {
    _id: 'default-extra10k',
    code: 'EXTRA10K',
    discountType: 'percent',
    value: 10,
    maxDiscount: 10000,
    minOrder: 0,
    active: true,
  },
];

export async function validateCoupon(req, res, next) {
  try {
    const { code, subtotal = 0 } = req.body || {};
    const normalized = String(code || '').trim().toUpperCase();
    if (!normalized) {
      return sendError(res, 'Coupon code is required.', 400);
    }

    let coupon = isMongoConnected()
      ? await Coupon.findOne({ code: normalized, active: true }).lean()
      : memCoupons.find((c) => c.code === normalized && c.active);

    if (!coupon && normalized === 'EXTRA10K') {
      coupon = memCoupons[0];
    }
    if (!coupon) {
      return sendError(res, 'Invalid or expired coupon code.', 404);
    }

    const sub = Number(subtotal) || 0;
    if (coupon.minOrder && sub < coupon.minOrder) {
      return sendError(res, `Minimum order of ₹${coupon.minOrder.toLocaleString('en-IN')} required.`, 400);
    }

    let discount =
      coupon.discountType === 'flat'
        ? coupon.value
        : Math.round((sub * coupon.value) / 100);
    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount);
    }

    return sendSuccess(res, { code: coupon.code, discount, coupon }, 'Coupon applied.');
  } catch (err) {
    return next(err);
  }
}

export async function adminListCoupons(_req, res, next) {
  try {
    const coupons = isMongoConnected()
      ? await Coupon.find({}).sort({ createdAt: -1 }).lean()
      : [...memCoupons];
    return sendSuccess(res, { coupons });
  } catch (err) {
    return next(err);
  }
}

export async function adminCreateCoupon(req, res, next) {
  try {
    const { code, discountType = 'percent', value, maxDiscount = 10000, minOrder = 0 } = req.body || {};
    if (!code?.trim() || !value) {
      return sendError(res, 'Coupon code and discount value are required.', 400);
    }

    const doc = {
      code: code.trim().toUpperCase(),
      discountType: discountType === 'flat' ? 'flat' : 'percent',
      value: Number(value),
      maxDiscount: Number(maxDiscount) || 0,
      minOrder: Number(minOrder) || 0,
      active: true,
    };

    let created;
    if (isMongoConnected()) {
      created = await Coupon.create(doc);
    } else {
      created = { ...doc, _id: `cpn-${Date.now()}`, createdAt: new Date().toISOString() };
      memCoupons.unshift(created);
    }
    return sendSuccess(res, created, 'Coupon created.', 201);
  } catch (err) {
    return next(err);
  }
}

export async function adminToggleCoupon(req, res, next) {
  try {
    const { id } = req.params;
    const { active } = req.body || {};
    let updated;
    if (isMongoConnected()) {
      updated = await Coupon.findByIdAndUpdate(id, { $set: { active: Boolean(active) } }, { new: true }).lean();
    } else {
      const idx = memCoupons.findIndex((c) => c._id === id);
      if (idx !== -1) {
        memCoupons[idx].active = Boolean(active);
        updated = memCoupons[idx];
      }
    }
    if (!updated) return sendError(res, 'Coupon not found.', 404);
    return sendSuccess(res, updated, 'Coupon updated.');
  } catch (err) {
    return next(err);
  }
}
