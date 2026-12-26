import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { Subscriber } from '../models/index.js';
import { requireRole } from '../middleware/auth.js';
import { isEmail } from '../utils.js';

const router = Router();
const admin = requireRole('superadmin');

router.post('/', rateLimit({ windowMs: 60000, limit: 5 }), async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!isEmail(email)) return res.status(400).json({ message: 'Enter a valid email' });
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.json({ message: 'You are subscribed' });
});
router.get('/', admin, async (req, res) => res.json(await Subscriber.find().sort({ consentAt: -1 })));
router.get('/export', admin, async (req, res) => {
  const rows = (await Subscriber.find()).map(s => {
    const email = /^[=+\-@]/.test(s.email) ? `'${s.email}` : s.email;
    return `"${email.replaceAll('"', '""')}",${s.consentAt.toISOString()}`;
  });
  res.attachment('subscribers.csv').send(['email,subscribed_at', ...rows].join('\n'));
});
// Removal requests are handled by the Super Admin
router.delete('/:id', admin, async (req, res) => {
  await Subscriber.findByIdAndDelete(req.params.id);
  res.json({ message: 'Removed' });
});
export default router;
