import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findAdminByEmail, touchAdminLogin } from '../utils/repository.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

export async function login(req, res, next) {
  try {
    const { email, password } = req.validatedBody;
    const admin = await findAdminByEmail(email);

    if (!admin || !admin.active) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
    const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

    const token = jwt.sign(
      {
        sub: String(admin._id),
        email: admin.email,
        role: admin.role,
      },
      secret,
      { expiresIn }
    );

    await touchAdminLogin(admin._id);

    return sendSuccess(
      res,
      {
        token,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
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
  return sendSuccess(res, null, 'Signed out successfully.');
}
