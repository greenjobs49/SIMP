import mysql from 'mysql2/promise';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import { Content } from '../src/models/index.js';

const e = process.env;
const sql = await mysql.createConnection({
  host: '127.0.0.1', port: Number(e.WP_DB_PORT), user: e.WP_DB_USER,
  password: e.WP_DB_PASSWORD, database: e.WP_DB_NAME, charset: 'utf8mb4'
});
await connectDB();
const q = async (text, args = []) => (await sql.query(text, args))[0];

const posts = await q(`SELECT ID, post_type, post_title, post_name, post_content, post_excerpt,
  post_date_gmt FROM orvx_posts WHERE post_status='publish' AND post_type IN ('post','page')`);

for (const p of posts) {
  const rows = await q('SELECT meta_key, meta_value FROM orvx_postmeta WHERE post_id=?', [p.ID]);
  const meta = Object.fromEntries(rows.map(r => [r.meta_key, r.meta_value]));
  const categories = await q(`SELECT t.name, t.slug FROM orvx_term_relationships r
    JOIN orvx_term_taxonomy x ON x.term_taxonomy_id=r.term_taxonomy_id AND x.taxonomy='category'
    JOIN orvx_terms t ON t.term_id=x.term_id WHERE r.object_id=?`, [p.ID]);
  const [image] = await q(`SELECT meta_value FROM orvx_postmeta
    WHERE post_id=? AND meta_key='_wp_attached_file'`, [meta._thumbnail_id || 0]);

  await Content.updateOne({ wpId: p.ID }, {
    type: p.post_type, title: p.post_title || '(untitled)', slug: p.post_name,
    html: p.post_content, excerpt: p.post_excerpt, publishedAt: p.post_date_gmt,
    categories, featuredImage: image?.meta_value,
    seo: { title: meta._yoast_wpseo_title, description: meta._yoast_wpseo_metadesc },
    elementorData: meta._elementor_data
  }, { upsert: true });
}
console.log('Migrated:', posts.length);
await sql.end();
await mongoose.disconnect();
