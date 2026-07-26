import jwt from 'jsonwebtoken';
import env from '../config/env.js';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

export default generateToken;
