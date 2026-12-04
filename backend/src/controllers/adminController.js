import { getDashboardStats } from '../utils/repository.js';
import { sendSuccess } from '../utils/apiResponse.js';

export async function getOverview(_req, res, next) {
  try {
    const stats = await getDashboardStats();
    return sendSuccess(res, stats, 'Dashboard overview fetched successfully.');
  } catch (err) {
    return next(err);
  }
}
