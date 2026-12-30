// Run from the project root: node apply-admin-update.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const F = 'frontend/src/', T = F + 'pages/training/';
const out = new Map();
const load = f => out.get(f) ?? readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
function edit(file, ...changes) {
  let s = load(file);
  for (const [from, to] of changes) {
    const next = typeof from === 'string' ? s.split(from).join(to) : s.replace(from, to);
    if (next === s) throw new Error(`Could not find ${from} in ${file}. Nothing was changed.`);
    s = next;
  }
  out.set(file, s);
}

out.set(F + 'lib/trainingDefaults.js', `export const TRAINING_DEFAULTS = {
  "solar-installation-training": {
    startDate: "21st March, 2027", price: "42,000", onlinePrice: "32,000", recordedPrice: "28,000",
    duration: "40 Live + 5 Practical Sessions", timings: "6:30pm to 8:30pm",
    offerText: "Get 10% Off with Early Booking",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/186e8ebf-d0d5-475b-b549-612200c921a9?template=1",
  },
  "mw-solar-training": {
    startDate: "16th December, 2026", price: "₹45,000 + 18% GST", duration: "7 Weeks", recordedSessions: "1 Year Free",
    offerText: "Winter Offer get 11% OFF! 💰 Pay just ₹40,000 + GST instead of ₹53,100 — Limited seats. Don’t miss this opportunity to level up!",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8",
  },
  "bess-training": {
    startDate: "15 January, 2027", price: "₹10,000 + 18% GST", duration: "2 Weeks", timings: "6:30 PM to 8:30 PM",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/db8aaeaa-1d54-4702-98e0-3e44bf9eea3e?template=1",
  },
  "practical-solar-training": {
    startDate: "5th to 9th April 2027", price: "₹15000 + 18% GST", duration: "5 Days", location: "Pune",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/d79fc15d-c9bc-44dc-a9d2-772e56f894a1?template=1",
  },
};

// Saved values replace the defaults; empty ones are ignored
export const mergeTraining = (slug, saved) => ({
  ...TRAINING_DEFAULTS[slug],
  ...Object.fromEntries(Object.entries(saved || {}).filter(([, v]) => String(v ?? "").trim())),
});
`);

out.set(F + 'lib/useTrainingSettings.js', `import { useEffect, useState } from "react";
import { mergeTraining } from "./trainingDefaults.js";

export default function useTrainingSettings(slug) {
  const [settings, setSettings] = useState(() => mergeTraining(slug));
  useEffect(() => {
    let active = true;
    fetch(\`/api/settings/training-\${slug}\`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => active && setSettings(mergeTraining(slug, data)))
      .catch(() => {});
    return () => { active = false; };
  }, [slug]);
  return { settings };
}
`);

out.set(F + 'components/AdSlot.jsx', `import useFetch from "../lib/useFetch.js";

export function AdSlot({ placement, fallback = "" }) {
  const { data } = useFetch(\`/api/ads?placement=\${placement}\`);
  const ad = data?.[0];
  const image = ad?.image || fallback;
  if (!image) return null;
  const img = <img src={image} alt={ad?.title || "Advertisement"} loading="lazy" className="aspect-[1040/276] w-full rounded-[25px] object-cover" />;
  return (
    <section aria-label="Advertisement" className="mx-auto max-w-[66rem] px-4 py-12">
      {ad?.link ? <a href={ad.link} target="_blank" rel="noopener noreferrer" className="block">{img}</a> : img}
    </section>
  );
}
`);
for (const [name, place] of [['AdBanner', 'home'], ['SecondAdBanner', 'home-2']])
  out.set(F + `components/${name}.jsx`, `import { AdSlot } from "./AdSlot.jsx";
export function ${name}() {
  return <AdSlot placement="${place}" fallback="/ecosystem/advertisement-placeholder.svg" />;
}
`);

edit('backend/src/routes/ads.js', ['["home", "training", "blog", "all"]', '["home", "home-2", "training", "blog", "all"]']);

// New uploads are full paths; only old WordPress paths need the prefix
edit(F + 'lib/wp.js', ['path => `/uploads/wp/${path}`', 'path => (/^(https?:|\\/)/.test(path) ? path : `/uploads/wp/${path}`)']);

edit(F + 'pages/TrainingPage.jsx',
  ['const pages = {', 'import { AdSlot } from "../components/AdSlot.jsx";\n\nconst pages = {'],
  ['return <Page />;', 'return (\n    <>\n      <Page />\n      <AdSlot placement="training" />\n    </>\n  );']);
edit(F + 'pages/Blog.jsx',
  ["import useFetch", "import { AdSlot } from '../components/AdSlot.jsx';\nimport useFetch"],
  ['<PostList {...posts} />', '<PostList {...posts} />\n      <AdSlot placement="blog" />']);
edit(F + 'pages/Content.jsx',
  ["import useFetch", "import { AdSlot } from '../components/AdSlot.jsx';\nimport useFetch"],
  ["__html: DOMPurify.sanitize(data.html || '') }} />", "__html: DOMPurify.sanitize(data.html || '') }} />\n      {data.type === 'post' && <AdSlot placement=\"blog\" />}"]);

const S = T + 'SolarInstallationTraining.jsx';
edit(S,
  [/\n *const \{ settings \} = useTrainingSettings\([\s\S]*?\n\);/, ''],
  ['export default function SolarInstallationTraining() {\n', 'export default function SolarInstallationTraining() {\n  const { settings } = useTrainingSettings("solar-installation-training");\n  const amounts = [settings.onlinePrice, settings.price, settings.recordedPrice];\n'],
  ['`Fee: ${settings.price}`', '`Fee: ₹${settings.price} (Inclusive GST)`'],
  ['<CTA />', '<CTA url={settings.bookingUrl} />'],
  ['<CTA>ENQUIRE NOW', '<CTA url={settings.bookingUrl}>ENQUIRE NOW'],
  ['<CTA>Get 10% Off with Early Booking</CTA>', '<CTA url={settings.bookingUrl}>{settings.offerText}</CTA>'],
  ['button, color }) => (', 'button, color }, n) => ('],
  ['{amount}/-', '{amounts[n]}/-'],
  ['<CTA id={id} color={color}>', '<CTA id={id} url={featured ? settings.bookingUrl : undefined} color={color}>'],
  ['{answers.map((a)', "{(question === 'Fees of the training?' ? [`Practical + Online Sessions ₹${settings.price}/-`, `Online Sessions ₹${settings.onlinePrice}/-`] : answers).map((a)"]);

edit(T + 'MwSolarTraining.jsx',
  [/const \{ settings \} = useTrainingSettings\("mw-solar"[\s\S]*?\} = settings;/,
   'const { settings } = useTrainingSettings("mw-solar-training");\n  const { price, startDate, duration, recordedSessions, bookingUrl, offerText } = settings;'],
  ['{fee}', '{price}'], ['<p>{date}</p>', '<p>{startDate}</p>'], ['{faqFee}', '{price}'],
  [/<span( aria-hidden="true")?>Winter Offer[^<]*<\/span>/g, '<span$1>{offerText}</span>']);

const hook = slug => `  const { settings: s } = useTrainingSettings("${slug}");\n`;
const imp = "import useTrainingSettings from '../../lib/useTrainingSettings.js';\nimport './page.css';";
edit(T + 'BessTraining.jsx',
  ["import './page.css';", imp],
  ['({ light = false }) => (', '({ light = false, href }) => ('], ['href={JOIN_URL}', 'href={href}'],
  ['<JoinButton />', '<JoinButton href={s.bookingUrl} />'], ['<JoinButton light />', '<JoinButton light href={s.bookingUrl} />'],
  [/const STATS = \[[\s\S]*?\n\];/, "const stats = (s) => [\n  ['devices', 'Starting From', s.startDate],\n  ['rupee', 'Training Fee', s.price],\n  ['clock', 'Training Duration', s.duration],\n  ['laptop', 'Sessions Time', s.timings],\n];"],
  ['{STATS.map(', '{stats(s).map('],
  ['export default function BessTraining() {\n', 'export default function BessTraining() {\n' + hook('bess-training')]);
edit(T + 'PracticalSolarTraining.jsx',
  ["import './page.css';", imp],
  ['({ light = false }) => (', '({ light = false, href }) => ('], ['href={BOOK_URL}', 'href={href}'],
  ['<Book />', '<Book href={s.bookingUrl} />'], ['<Book light />', '<Book light href={s.bookingUrl} />'],
  [/const STATS = \[[\s\S]*?\n\];/, "const stats = (s) => [\n  ['rupee', 'Training Fee', s.price],\n  ['calendar', 'Date', s.startDate],\n  ['clock', 'Training Duration', s.duration],\n  ['arrow', 'Location', s.location],\n];"],
  ['{STATS.map(', '{stats(s).map('],
  ['export default function PracticalSolarTraining() {\n', 'export default function PracticalSolarTraining() {\n' + hook('practical-solar-training')]);

edit(F + 'pages/Admin.jsx',
  ['const TRAINING_PAGES', 'import { TRAINING_DEFAULTS, mergeTraining } from "../lib/trainingDefaults.js";\n\nconst TRAINING_PAGES'],
  [/const emptyTraining = \{[\s\S]*?\n\};\n/, ''],
  ['useState(emptyTraining)', 'useState({})'],
  [/setTrainingForm\(\{\s*\.\.\.emptyTraining,[\s\S]*?\}\);/, 'setTrainingForm(mergeTraining(slug, data));'],
  ['const data = await adminApi(`/settings/training-${slug}`);', 'setTrainingForm({});\n    const data = await adminApi(`/settings/training-${slug}`);'],
  [/async \(\) => \{\s*const data = await adminApi\("\/content\/admin\/all\?limit=50"\);/, 'async (q = "") => {\n    const data = await adminApi(`/content/admin/all?type=post&limit=50&q=${encodeURIComponent(q)}`);'],
  ['<option value="home">Homepage</option>', '<option value="home">Homepage banner 1</option>\n                      <option value="home-2">Homepage banner 2</option>'],
  [/<div className="grid gap-4 md:grid-cols-2">\s*<Field\s+label="Current price[\s\S]*?<div className="mt-5">/,
   `<div className="grid gap-4 md:grid-cols-2">
                  {Object.keys(TRAINING_DEFAULTS[trainingSlug]).map((key) => (
                    <Field
                      key={key}
                      label={key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                      value={trainingForm[key]}
                      onChange={(v) => setTrainingForm({ ...trainingForm, [key]: v })}
                    />
                  ))}
                </div>

                <div className="mt-5">`],
  [/<div className="overflow-x-auto[^>]*>(?=\s*<table[^>]*>\s*<thead[^>]*>\s*<tr>\s*<th className="p-3">Title)/,
   '<input aria-label="Search blogs" placeholder="Search blogs by title" className="w-full rounded-lg border bg-white px-3 py-2"\n                onChange={(e) => loadBlogs(e.target.value).catch((err) => notify(err.message, true))} />\n              $&']);

for (const [file, text] of out) writeFileSync(file, text);
console.log(`Updated ${out.size} files`);