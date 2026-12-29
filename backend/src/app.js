import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import auth from './routes/auth.js';
import content from './routes/content.js';
import newsletter from './routes/newsletter.js';
import ads from './routes/ads.js';
import payments from './routes/payments.js';
import users from './routes/users.js';
import media from './routes/media.js';
import site from './routes/site.js';
import seoFiles from './routes/seo-files.js';
import { Redirect } from './models/index.js';

export const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && origin && origin !== process.env.CLIENT_URL)
    return res.status(403).json({ message: 'Not allowed' });
  next();
});
// Keep the raw body: Razorpay webhook signatures are checked against it
app.use(express.json({ limit: '1mb', verify: (req, res, buf) => { req.rawBody = buf; } }));
app.use(cookieParser());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', auth);
app.use('/api/content', content);
app.use('/api/newsletter', newsletter);
app.use('/api/ads', ads);
app.use('/api/payments', payments);
app.use('/api/users', users);
app.use('/api/media', media);
app.use('/api', site);
app.use('/uploads', express.static('uploads'));
app.use(seoFiles);
app.use(async (req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
  const hit = await Redirect.findOne({ from: req.path });
  return hit ? res.redirect(hit.code, hit.to) : next();
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: 'Already exists' });
  if (['ValidationError', 'CastError', 'MulterError'].includes(err.name))
    return res.status(400).json({ message: 'Check the details and try again' });
  res.status(err.status || 500).json({ message: 'Request failed' });
});
