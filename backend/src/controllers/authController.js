import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { isMongoConnected } from '../config/db.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';

let activeSessionId = null;

export function getActiveSessionId() {
  return activeSessionId;
}

const memAdmin = {
  id: 'fixed-admin',
  name: process.env.ADMIN_NAME || 'NFI Atelier Admin',
  email: (process.env.ADMIN_EMAIL || 'owner@nationalfurniture.in').trim().toLowerCase(),
  passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'NfiAtelier#2026!', 10),
  role: 'admin',
};

export const FIXED_ADMIN = memAdmin;

async function getOrSeedAdmin() {
  if (!isMongoConnected()) return memAdmin;
  let admin = await Admin.findOne({ role: 'admin' }).select('+passwordHash');
  if (!admin) {
    const email = (process.env.ADMIN_EMAIL || 'owner@nationalfurniture.in').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD || 'NfiAtelier#2026!';
    const passwordHash = await bcrypt.hash(password, 10);
    admin = await Admin.create({
      name: process.env.ADMIN_NAME || 'NFI Atelier Admin',
      email,
      passwordHash,
      role: 'admin',
    });
  }
  return admin;
}

function issueToken(admin) {
  const secret = process.env.JWT_SECRET || 'dev_only_fallback_secret_change_in_production';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  activeSessionId = crypto.randomUUID();
  return jwt.sign(
    {
      sub: String(admin._id || admin.id),
      email: admin.email,
      role: admin.role || 'admin',
      sid: activeSessionId,
    },
    secret,
    { expiresIn }
  );
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.validatedBody;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    const admin = await getOrSeedAdmin();
    const emailMatches = normalizedEmail === admin.email.toLowerCase();
    const passwordMatches = emailMatches && (await bcrypt.compare(password, admin.passwordHash));

    if (!emailMatches || !passwordMatches) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const token = issueToken(admin);
    return sendSuccess(
      res,
      {
        token,
        admin: {
          id: String(admin._id || admin.id),
          name: admin.name,
          email: admin.email,
          role: admin.role || 'admin',
        },
      },
      'Signed in successfully.'
    );
  } catch (err) {
    return next(err);
  }
}

export async function me(req, res) {
  return sendSuccess(res, { admin: req.admin }, 'Authenticated admin.');
}

export async function logout(_req, res) {
  activeSessionId = null;
  return sendSuccess(res, {}, 'Signed out.');
}

export async function updateCredentials(req, res, next) {
  try {
    const { currentPassword, newName, newEmail, newPassword } = req.body || {};
    if (!currentPassword) {
      return sendError(res, 'Current password is required.', 400);
    }
    if (!newName && !newEmail && !newPassword) {
      return sendError(res, 'Provide a new name, email, or password.', 400);
    }
    if (newPassword && String(newPassword).length < 8) {
      return sendError(res, 'New password must be at least 8 characters.', 400);
    }

    const admin = await getOrSeedAdmin();
    const valid = await bcrypt.compare(String(currentPassword), admin.passwordHash);
    if (!valid) {
      return sendError(res, 'Current password is incorrect.', 401);
    }

    if (newName) {
      admin.name = String(newName).trim();
    }
    if (newEmail) {
      admin.email = String(newEmail).trim().toLowerCase();
    }
    if (newPassword) {
      admin.passwordHash = await bcrypt.hash(String(newPassword), 10);
    }

    if (isMongoConnected() && typeof admin.save === 'function') {
      await admin.save();
    }

    const token = issueToken(admin);
    return sendSuccess(
      res,
      {
        token,
        admin: {
          id: String(admin._id || admin.id),
          name: admin.name,
          email: admin.email,
          role: admin.role || 'admin',
        },
      },
      'Admin credentials updated successfully.'
    );
  } catch (err) {
    return next(err);
  }
}

export async function recoverCredentials(req, res, next) {
  try {
    const { recoveryKey, newEmail, newPassword } = req.body || {};
    const expectedKey = process.env.ADMIN_RECOVERY_KEY || 'NFI-RECOVERY-2026';

    if (!recoveryKey || String(recoveryKey).trim() !== expectedKey) {
      return sendError(res, 'Invalid recovery key.', 403);
    }
    if (!newEmail && !newPassword) {
      return sendError(res, 'Provide a new email or a new password.', 400);
    }
    if (newPassword && String(newPassword).length < 8) {
      return sendError(res, 'New password must be at least 8 characters.', 400);
    }

    const admin = await getOrSeedAdmin();
    if (newName) {
      admin.name = String(newName).trim();
    }
    if (newEmail) {
      admin.email = String(newEmail).trim().toLowerCase();
    }
    if (newPassword) {
      admin.passwordHash = await bcrypt.hash(String(newPassword), 10);
    }

    if (isMongoConnected() && typeof admin.save === 'function') {
      await admin.save();
    }

    return sendSuccess(
      res,
      { email: admin.email },
      'Admin credentials recovered. You can now sign in with your new credentials.'
    );
  } catch (err) {
    return next(err);
  }
}
