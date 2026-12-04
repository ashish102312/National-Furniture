import { sendError } from '../utils/apiResponse.js';

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const formatted = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || 'body',
        message: issue.message,
      }));
      return sendError(res, formatted[0]?.message || 'Invalid request payload.', 400, formatted);
    }
    req.validatedBody = result.data;
    return next();
  };
}
