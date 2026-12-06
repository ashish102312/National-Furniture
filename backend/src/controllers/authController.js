import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

let activeSessionId = null;

export function getActiveSessionId() {
  return activeSessionId;
}

export const FIXED_ADMIN = Object.freeze({
  id: 'fixed-admin',
  name: process.env.ADMIN_NAME || 'NFI Atelier Admin',
  email: (process.env.ADMIN_EMAIL || 'admin@nfiatelier.example').trim().toLowerCase(),
  password: process.env.ADMIN_PASSWORD || 'ChangeMeStrong!2026',
  role: 'admin',
});

export async function login(req, res, next) {
  try {
    const { email, password } = req.validatedBody;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (normalizedEmail !== FIXED_ADMIN.email || password !== FIXED_ADMIN.password) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
    const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

    activeSessionId = crypto.randomUUID();

    const token = jwt.sign(
      {
        sub: FIXED_ADMIN.id,
        email: FIXED_ADMIN.email,
        role: FIXED_ADMIN.role,
        sid: activeSessionId,
      },
      secret,
      { expiresIn }
    );

    return sendSuccess(
      res,
      {
        token,
        admin: {
          id: FIXED_ADMIN.id,
          name: FIXED_ADMIN.name,
          email: FIXED_ADMIN.email,
          role: FIXED_ADMIN.role,
        },
      },
      'Signed in successfully.'
    );
  } catch (err) {
    return next(err);
  }
}

export async function me(req, res) {
  return sendSuccess(res, { admin: req.admin }, 'Authenticated admin session.');
}

export async function logout(_req, res) {
  activeSessionId = null;
  return sendSuccess(res, null, 'Signed out successfully.');
}
