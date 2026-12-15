import jwt from 'jsonwebtoken';

/**
 * Sign a JWT token containing the user's ID and role for RBAC.
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

export default generateToken;
