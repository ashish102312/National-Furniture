import { Router } from 'express';
import { subscribe, unsubscribe } from '../controllers/newsletterController.js';
import { formLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { newsletterSubscribeSchema, newsletterUnsubscribeSchema } from '../utils/validators.js';

const router = Router();

router.post('/subscribe', formLimiter, validateBody(newsletterSubscribeSchema), subscribe);
router.post('/unsubscribe', formLimiter, validateBody(newsletterUnsubscribeSchema), unsubscribe);

export default router;
