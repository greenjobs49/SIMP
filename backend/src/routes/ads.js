import { Router } from 'express';
import { Ad } from '../models/index.js';
import { requireRole } from '../middleware/auth.js';
import { pick } from '../utils.js';

const router = Router();
const admin = requireRole('superadmin');
const fields = ['title', 'image', 'link', 'placement', 'active'];
const safe = body => !body.link || /^https?:\/\//i.test(body.link);

router.get('/', async (req, res) =>
  res.json(await Ad.find({ active: true, placement: String(req.query.placement || 'home') })));
router.get('/all', admin, async (req, res) => res.json(await Ad.find()));
router.post('/', admin, async (req, res) => {
  const data = pick(req.body, fields);
  if (!safe(data)) return res.status(400).json({ message: 'Link must start with http' });
  res.status(201).json(await Ad.create(data));
});
router.put('/:id', admin, async (req, res) => {
  const data = pick(req.body, fields);
  if (!safe(data)) return res.status(400).json({ message: 'Link must start with http' });
  res.json(await Ad.findByIdAndUpdate(req.params.id, data, { new: true }));
});
router.delete('/:id', admin, async (req, res) => {
  await Ad.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});
export default router;
