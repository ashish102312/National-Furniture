import crypto from 'crypto';
import Razorpay from 'razorpay';
import Product from '../models/Product.js';
import { Order } from '../models/Order.js';
import { isMongoConnected } from '../config/db.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { createEventNotification } from './notificationController.js';

function getRazorpayClient() {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) return null;
  return new Razorpay({ key_id, key_secret });
}

async function computeServerAmount(items = [], promoCode = '') {
  let subtotal = 0;
  for (const item of items) {
    const qty = Math.max(1, Number(item.quantity) || 1);
    let unitPrice = Number(item.price) || 0;
    if (isMongoConnected() && item.slug) {
      const dbProd = await Product.findOne({ slug: item.slug }).select('price').lean();
      if (dbProd && typeof dbProd.price === 'number') {
        unitPrice = dbProd.price;
      }
    }
    subtotal += unitPrice * qty;
  }

  let discount = 0;
  if (String(promoCode || '').trim().toUpperCase() === 'EXTRA10K') {
    discount = Math.min(10000, Math.round(subtotal * 0.1));
  }
  const total = Math.max(1, subtotal - discount);
  return { subtotal, discount, total };
}

export async function createRazorpayOrder(req, res, next) {
  try {
    const client = getRazorpayClient();
    if (!client) {
      return sendError(res, 'Razorpay keys are not configured on the server.', 503);
    }

    const { items = [], promoCode = '' } = req.body || {};
    const { subtotal, discount, total } = await computeServerAmount(items, promoCode);

    const rzpOrder = await client.orders.create({
      amount: Math.round(total * 100),
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    });

    return res.json({
      success: true,
      id: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      key_id: process.env.RAZORPAY_KEY_ID,
      subtotal,
      discount,
      total,
    });
  } catch (err) {
    return next(err);
  }
}

export async function verifyRazorpayPayment(req, res, next) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderSnapshot,
    } = req.body || {};

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return sendError(res, 'Razorpay secret is not configured on the server.', 503);
    }

    const expected = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expected !== razorpay_signature) {
      return sendError(res, 'Invalid payment signature.', 400);
    }

    if (orderSnapshot && isMongoConnected()) {
      const orderId = orderSnapshot.orderId || razorpay_order_id;
      await Order.findOneAndUpdate(
        { orderId },
        {
          $set: {
            ...orderSnapshot,
            orderId,
            paymentId: razorpay_payment_id,
            paymentStatus: 'paid',
          },
        },
        { upsert: true, new: true }
      );

      try {
        await createEventNotification({
          type: 'order.placed',
          category: 'order_updates',
          title: `Payment Verified: ${orderId}`,
          body: `${orderSnapshot.customer?.fullName || 'Customer'} paid ₹${Number(orderSnapshot.total || 0).toLocaleString('en-IN')}.`,
          link: '/admin/orders',
          idempotencyKey: `order:${orderId}`,
        });
      } catch {
        // ignore notification errors
      }
    }

    return sendSuccess(res, { verified: true, paymentId: razorpay_payment_id }, 'Payment verified.');
  } catch (err) {
    return next(err);
  }
}

export async function razorpayWebhook(req, res) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!webhookSecret) {
      return res.status(503).send('Webhook secret not configured');
    }

    const signature = req.headers['x-razorpay-signature'];
    const expected = crypto
      .createHmac('sha256', webhookSecret)
      .update(req.body)
      .digest('hex');

    if (signature !== expected) {
      return res.status(400).send('Invalid signature');
    }

    const event = JSON.parse(req.body.toString());
    const entity = event?.payload?.payment?.entity;
    if (event.event === 'payment.captured' && entity?.order_id && isMongoConnected()) {
      await Order.findOneAndUpdate(
        { orderId: entity.order_id },
        { $set: { paymentStatus: 'paid', paymentId: entity.id } }
      );
    } else if (event.event === 'payment.failed' && entity?.order_id && isMongoConnected()) {
      await Order.findOneAndUpdate(
        { orderId: entity.order_id },
        { $set: { paymentStatus: 'pending' } }
      );
    }

    return res.status(200).send('ok');
  } catch {
    return res.status(400).send('Webhook error');
  }
}
