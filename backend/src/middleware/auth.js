import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

// Reads the user from the database, so removed accounts lose access at once
export const requireRole = (...roles) => async (req, res, next) => {
  let id;
  try {
    ({ id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET));
  } catch {
    return res.status(401).json({ message: 'Please sign in' });
  }
  const user = await User.findById(id).select('email role');
  if (!user) return res.status(401).json({ message: 'Please sign in' });
  if (!roles.includes(user.role)) return res.status(403).json({ message: 'Not allowed' });
  req.user = user;
  next();
};
