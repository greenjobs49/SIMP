import { Router } from 'express';
import { Content } from '../models/index.js';

const router = Router();
const site = () => process.env.SITE_URL || 'https://solarismypassion.com';

router.get('/sitemap.xml', async (req, res) => {
  const docs = await Content.find({ status: 'published' }).select('type slug categories updatedAt');
  const urls = docs.map(d => {
    const path = d.type === 'post' ? `${d.categories[0]?.slug || 'blog'}/${d.slug}` : d.slug;
    return `<url><loc>${encodeURI(`${site()}/${path}/`)}</loc><lastmod>${d.updatedAt.toISOString()}</lastmod></url>`;
  });
  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
});
router.get('/robots.txt', (req, res) =>
  res.type('text/plain').send(`User-agent: *\nDisallow: /admin\nSitemap: ${site()}/sitemap.xml`));
export default router;
