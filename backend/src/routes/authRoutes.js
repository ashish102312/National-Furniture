import { Router } from 'express';
import {
  login,
  logout,
  me,
  recoverCredentials,
  updateCredentials,
} from '../controllers/authController.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { loginSchema } from '../utils/validators.js';

const router = Router();

router.post('/login', authLimiter, validateBody(loginSchema), login);
router.get('/me', requireAdmin, me);
router.post('/logout', logout);
router.patch('/credentials', requireAdmin, updateCredentials);
router.post('/recover', authLimiter, recoverCredentials);

export default router;
