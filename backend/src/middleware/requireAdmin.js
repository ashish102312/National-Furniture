import jwt from 'jsonwebtoken';
import { sendError } from '../utils/apiResponse.js';
import { findAdminById } from '../utils/repository.js';

export async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    if (!token) {
      return sendError(res, 'Authentication required.', 401);
    }

    const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
    const decoded = jwt.verify(token, secret);

    const admin = await findAdminById(decoded.sub);
    if (!admin || !admin.active) {
      return sendError(res, 'Admin account is inactive or no longer exists.', 401);
    }

    req.admin = {
      id: admin._id || admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };

    return next();
  } catch (err) {
    return sendError(res, 'Invalid or expired authentication token.', 401);
  }
}
