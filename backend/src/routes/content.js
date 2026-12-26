import { Router } from 'express';
import sanitizeHtml from 'sanitize-html';
import { Content } from '../models/index.js';
import { requireRole } from '../middleware/auth.js';
import { pick, slugify } from '../utils.js';

const router = Router();
const staff = requireRole('superadmin', 'editor');
const canPublish = user => user.role === 'superadmin' || process.env.EDITOR_CAN_PUBLISH === 'true';
const LIST = 'type status title slug excerpt publishedAt categories featuredImage';

function clean(body, user) {
  const data = pick(body, ['type', 'status', 'title', 'slug', 'html', 'excerpt', 'categories', 'featuredImage', 'seo']);
  if ('html' in data) data.html = sanitizeHtml(String(data.html), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat('img'),
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, img: ['src', 'alt', 'width', 'height'] }
  });
  if ('slug' in data) data.slug = slugify(data.slug);
  if (user.role === 'editor') data.type = 'post';
  if (data.status === 'published' && !canPublish(user)) data.status = 'pending';
  return data;
}

async function list(req, filter) {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 12, 1), 50);
  if (req.query.category) filter['categories.slug'] = String(req.query.category);
  if (req.query.q) filter.title = {
    $regex: String(req.query.q).slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i'
  };
  const [items, total] = await Promise.all([
    Content.find(filter).select(LIST).sort({ publishedAt: -1, createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Content.countDocuments(filter)
  ]);
  return { items, total, pages: Math.ceil(total / limit) };
}

router.get('/', async (req, res) => res.json(await list(req, { type: 'post', status: 'published' })));

router.get('/admin/all', staff, async (req, res) => {
  const filter = {};
  if (req.user.role === 'editor') filter.type = 'post';
  else if (req.query.type) filter.type = String(req.query.type);
  if (req.query.status) filter.status = String(req.query.status);
  res.json(await list(req, filter));
});

router.get('/admin/:id', staff, async (req, res) => {
  const doc = await Content.findById(req.params.id);
  if (!doc || (req.user.role === 'editor' && doc.type !== 'post')) return res.status(404).json({ message: 'Not found' });
  res.json(doc);
});

router.get('/:slug', async (req, res) => {
  const doc = await Content.findOne({ slug: String(req.params.slug), status: 'published' }).select('-elementorData');
  if (!doc) return res.status(404).json({ message: 'Not found' });
  res.json(doc);
});

router.post('/', staff, async (req, res) => {
  const data = clean(req.body, req.user);
  data.slug = data.slug || slugify(data.title || '');
  data.status = data.status || 'draft';
  if (await Content.exists({ slug: data.slug })) return res.status(409).json({ message: 'This URL is already used' });
  if (data.status === 'published') data.publishedAt = new Date();
  res.status(201).json(await Content.create(data));
});

router.put('/:id', staff, async (req, res) => {
  const doc = await Content.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  if (req.user.role === 'editor' && (doc.type !== 'post' || (doc.status === 'published' && !canPublish(req.user))))
    return res.status(403).json({ message: 'Ask the Super Admin to edit this' });
  const data = clean(req.body, req.user);
  if (data.slug && await Content.exists({ slug: data.slug, _id: { $ne: doc._id } }))
    return res.status(409).json({ message: 'This URL is already used' });
  doc.set(data);
  if (doc.status === 'published' && !doc.publishedAt) doc.publishedAt = new Date();
  res.json(await doc.save());
});

router.delete('/:id', requireRole('superadmin'), async (req, res) => {
  await Content.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
