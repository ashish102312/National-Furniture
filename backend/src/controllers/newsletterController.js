import {
  listSubscribers,
  subscribeNewsletter,
  unsubscribeNewsletter,
  updateSubscriber,
} from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export async function subscribe(req, res, next) {
  try {
    const { email, consent, source } = req.validatedBody;
    const result = await subscribeNewsletter({ email, consent, source });

    if (result.alreadyActive) {
      return sendSuccess(
        res,
        { email: result.subscriber.email, status: result.subscriber.status, alreadySubscribed: true },
        'This email is already an active member of the NFI Patron Circle.',
        200
      );
    }

    return sendSuccess(
      res,
      { email: result.subscriber.email, status: result.subscriber.status },
      result.reactivated
        ? 'Welcome back to the NFI Patron Circle. Your subscription is active again.'
        : 'Welcome to the NFI Patron Circle. Your subscription with consent is confirmed.',
      201
    );
  } catch (err) {
    return next(err);
  }
}

export async function unsubscribe(req, res, next) {
  try {
    const { email } = req.validatedBody;
    const updated = await unsubscribeNewsletter(email);
    if (!updated) {
      return sendError(res, 'No subscription found for this email address.', 404);
    }
    return sendSuccess(
      res,
      { email: updated.email, status: updated.status },
      'You have been unsubscribed from NFI Patron Circle updates.'
    );
  } catch (err) {
    return next(err);
  }
}

export async function adminGetSubscribers(req, res, next) {
  try {
    const { status } = req.query;
    const subscribers = await listSubscribers({ status });
    return sendSuccess(res, subscribers, 'Subscribers fetched successfully.');
  } catch (err) {
    return next(err);
  }
}

export async function adminUpdateSubscriber(req, res, next) {
  try {
    const { status } = req.body;
    if (!['active', 'unsubscribed'].includes(status)) {
      return sendError(res, 'Invalid subscriber status.', 400);
    }
    const updated = await updateSubscriber(req.params.id, { status });
    if (!updated) {
      return sendError(res, 'Subscriber not found.', 404);
    }
    return sendSuccess(res, updated, 'Subscriber updated successfully.');
  } catch (err) {
    return next(err);
  }
}
