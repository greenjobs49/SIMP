import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { Content, Enquiry, Redirect, Setting } from '../models/index.js';
import { requireRole } from '../middleware/auth.js';
import { isEmail, pick } from '../utils.js';

const router = Router();
const admin = requireRole('superadmin');

router.get('/categories', async (req, res) => res.json(await Content.aggregate([
  { $match: { type: 'post', status: 'published' } }, { $unwind: '$categories' },
  { $group: { _id: '$categories.slug', name: { $first: '$categories.name' }, count: { $sum: 1 } } },
  { $sort: { name: 1 } }
])));

router.post('/enquiries', rateLimit({ windowMs: 60000, limit: 3 }), async (req, res) => {
  const data = pick(req.body, ['name', 'email', 'phone', 'message']);
  if (!isEmail(String(data.email))) return res.status(400).json({ message: 'Enter a valid email' });
  await Enquiry.create(data);
  res.status(201).json({ message: 'Thank you. We will contact you.' });
});
router.get('/enquiries', admin, async (req, res) => res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(500)));
router.put('/enquiries/:id', admin, async (req, res) =>
  res.json(await Enquiry.findByIdAndUpdate(req.params.id, { handled: Boolean(req.body?.handled) }, { new: true })));

// Editable page text and images, for example /settings/home-hero
router.get('/settings/:key', async (req, res) =>
  res.json((await Setting.findOne({ key: String(req.params.key) }))?.value ?? null));
router.put('/settings/:key', admin, async (req, res) => {
  await Setting.updateOne({ key: String(req.params.key) }, { value: req.body?.value }, { upsert: true });
  res.json({ message: 'Saved' });
});

router.get('/seo/missing', admin, async (req, res) => res.json(await Content.find({
  status: 'published',
  $or: [{ 'seo.title': { $in: [null, ''] } }, { 'seo.description': { $in: [null, ''] } }]
}).select('type title slug seo')));

router.get('/redirects', admin, async (req, res) => res.json(await Redirect.find()));
router.post('/redirects', admin, async (req, res) =>
  res.status(201).json(await Redirect.create(pick(req.body, ['from', 'to', 'code']))));
router.delete('/redirects/:id', admin, async (req, res) => {
  await Redirect.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});
export default router;
