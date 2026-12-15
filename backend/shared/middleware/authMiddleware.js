import jwt from 'jsonwebtoken';

/**
 * Protect routes by verifying the Bearer JWT in the Authorization header.
 */
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const err = new Error('Not authorized, no token provided');
    err.statusCode = 401;
    return next(err);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    return next();
  } catch (error) {
    const err = new Error('Not authorized, token invalid or expired');
    err.statusCode = 401;
    return next(err);
  }
};

export default protect;
