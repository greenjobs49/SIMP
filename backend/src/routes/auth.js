import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { User } from '../models/index.js';

const router = Router();

router.post('/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.passwordHash)))
    return res.status(401).json({ message: 'Wrong email or password' });
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.cookie('token', token, {
    httpOnly: true, sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production', maxAge: 8 * 3600 * 1000
  }).json({ role: user.role });
});

router.post('/logout', (req, res) => res.clearCookie('token').json({ ok: true }));

export default router;
