import { validationResult } from 'express-validator';

/**
 * Middleware to check express-validator results and return 400 with field errors on failure.
 */
const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return res.status(400).json({
      success: false,
      message: errors[0]?.message || 'Validation failed',
      errors,
    });
  }
  return next();
};

export default validateRequest;
