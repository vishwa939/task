/**
 * Restrict route access to specific roles (RBAC).
 * @param {...string} allowedRoles
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      const err = new Error('Forbidden: insufficient permissions');
      err.statusCode = 403;
      return next(err);
    }
    return next();
  };
};

export default authorizeRoles;
