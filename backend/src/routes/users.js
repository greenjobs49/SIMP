import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/index.js';
import { requireRole } from '../middleware/auth.js';

const router = Router();
router.get('/me', requireRole('superadmin', 'editor'), (req, res) =>
  res.json({ email: req.user.email, role: req.user.role }));

router.put('/me/password', requireRole('superadmin', 'editor'), async (req, res) => {
  const current = String(req.body?.current || '');
  const next = String(req.body?.next || '');
  const user = await User.findById(req.user.id);
  if (!(await bcrypt.compare(current, user.passwordHash)))
    return res.status(400).json({ message: 'Current password is wrong' });
  if (next.length < 12) return res.status(400).json({ message: 'Use 12 or more characters' });
  user.passwordHash = await bcrypt.hash(next, 12);
  await user.save();
  res.json({ message: 'Password changed' });
});

// Everything below is for the Super Admin only
router.use(requireRole('superadmin'));

router.get('/', async (req, res) => res.json(await User.find().select('email role')));

router.post('/', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const role = req.body?.role === 'superadmin' ? 'superadmin' : 'editor';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email' });
  if (password.length < 12) return res.status(400).json({ message: 'Use 12 or more characters' });
  if (await User.exists({ email })) return res.status(409).json({ message: 'This email is already added' });
  await User.create({ email, role, passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json({ message: `Added ${email}` });
});

router.delete('/:id', async (req, res) => {
  if (req.params.id === req.user.id) return res.status(400).json({ message: 'You cannot remove yourself' });
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Removed' });
});

export default router;
