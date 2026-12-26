import { cp, stat } from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { Content } from '../src/models/index.js';

const source = process.env.WP_UPLOADS_DIR;
if (!source) throw new Error('Set WP_UPLOADS_DIR in .env');
await stat(source);

// Copy only media files, never scripts that might be hiding in uploads
const allowed = /\.(jpe?g|png|webp|gif|pdf)$/i;
await cp(source, 'uploads/wp', {
  recursive: true,
  filter: async file => (await stat(file)).isDirectory() || allowed.test(path.basename(file))
});

await connectDB();
const old = /(?:https?:)?\/\/(?:www\.)?(?:solarismypassion\.com|simp\.local)\/wp-content\/uploads\//gi;
let changed = 0;
for (const doc of await Content.find().select('html')) {
  const html = (doc.html || '').replace(old, '/uploads/wp/');
  if (html !== doc.html) {
    await Content.updateOne({ _id: doc._id }, { html });
    changed++;
  }
}
console.log('Images copied. Pages updated:', changed);
await mongoose.disconnect();
