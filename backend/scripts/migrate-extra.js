import mysql from 'mysql2/promise';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { Content, Redirect, Setting } from '../src/models/index.js';

const e = process.env;
const WP = e.WP_URL || 'http://simp.local';
const sql = await mysql.createConnection({
  host: '127.0.0.1', port: Number(e.WP_DB_PORT), user: e.WP_DB_USER,
  password: e.WP_DB_PASSWORD, database: e.WP_DB_NAME, charset: 'utf8mb4'
});
await connectDB();
const q = async text => (await sql.query(text))[0];
const save = (key, value) => Setting.updateOne({ key }, { value }, { upsert: true });
const local = html => html
  .replace(/(?:https?:)?\/\/(?:www\.)?(?:simp\.local|solarismypassion\.com)\/wp-content\/uploads\//gi, '/uploads/wp/')
  .replace(/https?:\/\/simp\.local/gi, '');

// 1. Rendered HTML of posts and pages
for (const type of ['posts', 'pages']) {
  for (let page = 1, total = 1; page <= total; page++) {
    const res = await fetch(`${WP}/?rest_route=/wp/v2/${type}&per_page=20&page=${page}`);
    if (!res.ok) throw new Error(`WordPress returned ${res.status} for ${type}`);
    total = Number(res.headers.get('x-wp-totalpages'));
    for (const item of await res.json())
      await Content.updateOne({ wpId: item.id }, { html: local(item.content.rendered) });
  }
  console.log('Updated', type);
}

// 2. Menus
const menus = await q(`SELECT t.name AS menu, p.ID, p.menu_order, p.post_title
  FROM orvx_posts p
  JOIN orvx_term_relationships r ON r.object_id=p.ID
  JOIN orvx_term_taxonomy x ON x.term_taxonomy_id=r.term_taxonomy_id AND x.taxonomy='nav_menu'
  JOIN orvx_terms t ON t.term_id=x.term_id
  WHERE p.post_type='nav_menu_item' AND p.post_status='publish'
  ORDER BY t.name, p.menu_order`);
for (const item of menus) {
  const meta = await q(`SELECT meta_key, meta_value FROM orvx_postmeta WHERE post_id=${Number(item.ID)}`);
  item.meta = Object.fromEntries(meta.map(m => [m.meta_key, m.meta_value]));
}
await save('menus', menus);
console.log('Menu items:', menus.length);

// 3. Redirects
try {
  const rows = await q(`SELECT url, action_data, action_code FROM orvx_redirection_items
    WHERE status='enabled' AND action_type='url' AND regex=0`);
  for (const r of rows)
    await Redirect.updateOne({ from: r.url },
      { to: r.action_data, code: r.action_code === 302 ? 302 : 301 }, { upsert: true });
  console.log('Redirects:', rows.length);
} catch (err) {
  console.log('Redirects skipped:', err.message);
}

// 4. Web Stories and Elementor templates, kept for reference
for (const [key, type] of [['stories', 'web-story'], ['templates', 'elementor_library']]) {
  const rows = await q(`SELECT ID, post_title, post_name, post_content FROM orvx_posts
    WHERE post_type='${type}' AND post_status='publish'`);
  await save(key, rows);
  console.log(key, rows.length);
}

await sql.end();
await mongoose.disconnect();