import jwt from 'jsonwebtoken';
import { sendError } from '../utils/apiResponse.js';
import { FIXED_ADMIN, getActiveSessionId } from '../controllers/authController.js';

export async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    if (!token) {
      return sendError(res, 'Authentication required.', 401);
    }

    const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
    const decoded = jwt.verify(token, secret);

    if (decoded.sub !== FIXED_ADMIN.id || !decoded.sid || decoded.sid !== getActiveSessionId()) {
      return sendError(res, 'Session expired or signed in on another device.', 401);
    }

    req.admin = {
      id: FIXED_ADMIN.id,
      name: FIXED_ADMIN.name,
      email: FIXED_ADMIN.email,
      role: FIXED_ADMIN.role,
    };

    return next();
  } catch (err) {
    return sendError(res, 'Invalid or expired authentication token.', 401);
  }
}
