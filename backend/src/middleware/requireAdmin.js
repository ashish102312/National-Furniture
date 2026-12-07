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

    if (!decoded?.sub || !['admin', 'superadmin'].includes(decoded.role)) {
      return sendError(res, 'Session expired or invalid admin token.', 401);
    }

    req.admin = {
      id: decoded.sub,
      name: decoded.name || FIXED_ADMIN.name,
      email: decoded.email || FIXED_ADMIN.email,
      role: decoded.role,
    };

    return next();
  } catch (err) {
    return sendError(res, 'Invalid or expired authentication token.', 401);
  }
}
