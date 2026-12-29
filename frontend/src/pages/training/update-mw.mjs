// Usage: node update-mw.mjs path/to/MwSolarTraining.jsx path/to/page.css
import fs from 'node:fs';
const [jsxPath, cssPath] = process.argv.slice(2);
if (!jsxPath || !cssPath) throw new Error('Give the JSX path and the page.css path');
let jsx = fs.readFileSync(jsxPath, 'utf8').replace(/\r\n/g, '\n');
const css = fs.readFileSync(cssPath, 'utf8');
if (jsx.includes('WeekTabs') || css.includes('MW PAGE: MATCH OLD DESIGN')) throw new Error('Already updated');

const swap = (from, to) => {
  const next = jsx.replace(from, () => to);
  if (next === jsx) throw new Error('Not found, nothing was written: ' + from);
  jsx = next;
};

const helpers = String.raw`
const paths = {
  laptop: 'M4 5h16v11H4zM2 19h20',
  student: 'M2 8l10-4 10 4-10 4zM6 10v4c3 3 9 3 12 0v-4',
  rupee: 'M6 4h12M6 9h12M6 4c10 0 10 10 0 10l9 7',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4',
  clock: 'M12 3a9 9 0 100 18 9 9 0 100-18M12 7v5l4 2',
  devices: 'M4 16V5h14v3M2 19h11M16 11h6v9h-6z',
  cloud: 'M7 11a4 4 0 010-7 5 5 0 019 0 4 4 0 011 7zM12 11v7M8 11v4H5M16 11v4h3M12 18v3M4 15v.1M20 15v.1',
  panel: 'M5 4h14l2 11H3zM4 9h16M9 4l-1 11M15 4l1 11M12 15v5M8 20h8'
};
const Icon = ({ name }) => (
  <svg className="mw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
);

function WeekTabs({ children }) {
  const weeks = Children.toArray(children).filter((c) => c.type === 'details');
  const [active, setActive] = useState(0);
  const [, ...body] = Children.toArray(weeks[active].props.children);
  return (
    <div className="mw-tabs">
      <div className="mw-tab-list" role="tablist">
        {weeks.map((week, i) => (
          <button key={i} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{Children.toArray(week.props.children)[0].props.children}</button>
        ))}
      </div>
      <div className="mw-tab-panel" role="tabpanel">{body}</div>
    </div>
  );
}

function VideoCover() {
  const [playing, setPlaying] = useState(false);
  if (playing) return <iframe className="video" src="https://www.youtube-nocookie.com/embed/lG4j1L__TIs?rel=0&autoplay=1" title="Training video" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />;
  return <button type="button" className="video mw-cover" aria-label="Play video" onClick={() => setPlaying(true)} style={{ backgroundImage: 'url("' + upload('2026/11/MW-training.png') + '")' }}><span>▶</span></button>;
}
`;

swap("import './page.css';", "import './page.css';\nimport { Children, useState } from 'react';\n" + helpers);

swap('style={{backgroundImage: "url(\\"/uploads/wp/2025/03/owHwWS3i9kWLlXYD1xRdLzP8Ms.png\\")"}}',
  `style={{ backgroundImage: 'url("' + upload("2025/03/owHwWS3i9kWLlXYD1xRdLzP8Ms.png") + '")' }}`);
for (const [title, icon] of [['Interactive Sessions', 'laptop'], ['Limited Seats', 'student'], ['Training Free', 'rupee'], ['Date', 'calendar'], ['Training Duration', 'clock'], ['Recorded Sessions', 'devices']])
  swap(`<h3>{"${title}"}</h3>`, `<Icon name="${icon}" /><h3>{"${title}"}</h3>`);
swap('<h3>{""}</h3><p>{"This intensive', '<Icon name="cloud" /><p>{"This intensive');
swap('<h3>{""}</h3><p>{"Ensures', '<Icon name="panel" /><p>{"Ensures');

const heading = '{"Course Curriculum"}</h2>\n        <div className="stack">';
swap(heading, '{"Course Curriculum"}</h2>\n        <WeekTabs>');
swap(/<\/details>\n        <\/div>(?=\n        <a className="cta")/, '</details>\n        </WeekTabs>');

for (const [name, company] of [['Mr. Sudhir Budhay', 'A Solar Power Project Consultant'], ['Ms. Shubhashree Chakraborty', 'NSEFI'], ['Mr. Kamlesh Kataria', 'Kalpa Power Private Limited'], ['Mr. Rahul Nalawade', 'SwayamUrja Renewable Energy'], ['Mr. Amiya Krishna Panda', 'HIRE'], ['Raj Singh Niranjan', 'Dr. Gopal Energy Foundation (DGEF)'], ['Dr. Surendra Bajpai', 'Swastik Sustainable Services'], ['MR. Ajmal Jamal', 'International Business Development'], ['Mr. Laxman Kanade', 'B. U. Bhandari Energy Pvt. Ltd.'], ['Mr. Raman Ladda', 'InfiSol Energy Limited']]) {
  const start = jsx.indexOf(`<strong>{"${name}"}</strong>`);
  const end = jsx.indexOf('</figcaption>', start);
  if (start < 0) throw new Error('Instructor not found: ' + name);
  jsx = jsx.slice(0, end) + `<p>{"${company}"}</p>` + jsx.slice(end);
}

swap(/<iframe className="video" src="https:\/\/www\.youtube-nocookie\.com\/embed\/lG4j1L__TIs\?rel=0"[^\n]*\/>/, '<VideoCover />');

const at = jsx.indexOf('<div className="split mw-faq"');
if (at < 0) throw new Error('FAQ not found');
jsx = jsx.slice(0, at) + jsx.slice(at)
  .replace(/<details><summary>/g, '<div className="mw-qa"><h3>')
  .replace(/<\/summary>/g, '</h3><p>')
  .replace(/<\/details>/g, '</p></div>');

const styles = String.raw`

/* ===== MW PAGE: MATCH OLD DESIGN ===== */
.training.page:has(.mw-hero) { background-color: #f9f9f9; }
.training.page .mw-icon { width: 30px; height: 30px; color: var(--mw-coral); flex-shrink: 0; }
.training.page .mw-hero ~ * .cta, .training.page .mw-hero-cta { text-transform: uppercase; font-weight: 500; }

.training.page .mw-hero { width: min(100% - 36px, 1180px); padding-bottom: 34px; }
.training.page .mw-hero-features { display: flex; flex-wrap: wrap; justify-content: center; width: 100%; gap: 30px; }
.training.page .mw-hero-features .box { display: flex; align-items: center; gap: 14px; border: 0; background: none; padding: 0; }
.training.page .mw-hero-features h3 { font-size: 1.4rem; font-weight: 400; }
.training.page .mw-hero-features p { display: none; }
.training.page .mw-hero-image { width: min(100%, 624px); height: auto; }
.training.page .mw-hero-stats { position: relative; margin: -130px -26px -16px; padding: 130px 28px 34px; background: linear-gradient(transparent 50px, var(--mw-coral) 50px); }
.training.page .mw-hero-stats::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 51px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'%3E%3Cpath fill='%23d46e5f' d='M0 0C30 0 70 1 100 7V10H0Z'/%3E%3C/svg%3E") center / 100% 100%; }
.training.page .mw-hero-stats .box { position: relative; flex-direction: row; justify-content: flex-start; align-items: center; gap: 18px; min-height: 82px; text-align: left; }
.training.page .mw-hero-stats .mw-icon { color: #fff; }
.training.page .mw-hero-stats h3, .training.page .mw-hero-stats p { grid-column: 2; }
.training.page .mw-hero-stats .box { display: grid; grid-template-columns: auto 1fr; align-content: center; row-gap: 0; }
.training.page .mw-hero-stats .mw-icon { grid-row: span 2; align-self: start; }
.training.page .mw-hero-cta { margin-top: 0; min-width: min(420px, 100%); padding: 20px; font-size: 1.3rem; box-shadow: 0 0 0 100vmax var(--mw-coral); clip-path: inset(-34px -100vmax); }

.training.page .mw-about .mw-about-primary .box { border: 0; background: none; padding: 0; }
.training.page .mw-about .box .mw-icon { width: 130px; height: 130px; margin: 0 auto 24px; }
.training.page .mw-about > .stack:last-child > .box { background: var(--mw-pink); border: 0; }
.training.page .mw-about > .stack:last-child > .box .mw-icon { width: 70px; height: 70px; }
.training.page .mw-about .split > div { display: grid; align-content: center; min-height: 180px; border-radius: 24px; }
.training.page .mw-about .split > div:not(.stack) { border: 1px solid #444; }
.training.page .mw-about .cta { justify-self: center; min-width: min(436px, 100%); padding: 18px; font-size: 1.3rem; }

.training.page .mw-curriculum, .training.page .mw-instructors { padding-inline: 0; }
.training.page .mw-curriculum { width: min(100% - 40px, 1440px); }
.training.page .mw-curriculum > h2, .training.page .mw-instructors > h2 { text-transform: uppercase; }
.training.page .mw-tabs { text-align: left; }
.training.page .mw-tab-list { display: flex; justify-content: center; overflow-x: auto; }
.training.page .mw-tab-list button { border: 0; background: none; padding: 1.2rem 1.8rem; font: inherit; font-weight: 600; color: #000; cursor: pointer; white-space: nowrap; }
.training.page .mw-tab-list button[aria-selected="true"] { background: var(--mw-coral); color: #fff; }
.training.page .mw-tab-panel { background: var(--mw-coral); padding: 2.5rem 1.4rem; color: #fff; }
.training.page .mw-tab-panel p { margin: 0 0 1.5rem; }
.training.page .mw-tab-panel ul { display: block; margin: 0 0 2rem; padding-left: 3.4rem; list-style: disc; }
@media (max-width: 700px) { .training.page .mw-tab-list { justify-content: flex-start; } }

.training.page .mw-instructors { width: min(100% - 40px, 1540px); }
.training.page .mw-instructor-grid { gap: 24px; margin-bottom: 32px; }
.training.page .mw-instructor-grid figure { padding: 44px 18px 60px; border-width: 2px; box-shadow: 0 0 12px rgba(0,0,0,.3); }
.training.page .mw-instructor-grid figure img { width: min(180px, 100%); height: auto; aspect-ratio: 1; margin-bottom: 40px; }
.training.page .mw-instructor-grid figcaption strong { font-size: 1.4rem; }
.training.page .mw-instructor-grid figcaption br + * { margin-top: 16px; }
.training.page .mw-instructor-grid figcaption { color: #777; }
.training.page .mw-instructor-grid figcaption p { margin: 20px 0 0; font-size: 1.15rem; color: #444; }

.training.page .mw-why .stack .stack { border: 2px solid var(--mw-coral); align-content: center; min-height: 180px; }
.training.page .mw-why .stack .stack > div:first-child p { font-weight: 700; font-size: 1.15rem; }
.training.page .mw-why .cta { min-width: min(420px, 100%); padding: 18px; font-size: 1.3rem; }
.training.page .mw-cover { border: 0; border-radius: 0; background: center / cover; cursor: pointer; }
.training.page .mw-why .mw-cover { border-radius: 0; }
.training.page .mw-cover span { display: inline-grid; place-items: center; width: 100px; height: 100px; border: 5px solid #fff; border-radius: 50%; color: #fff; font-size: 2.5rem; }

.training.page .mw-faq { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3rem; }
.training.page .mw-faq > h2 { text-align: left; font-weight: 500; font-size: clamp(2rem, 3.4vw, 3rem); }
.training.page .mw-faq > .stack { gap: 0; text-align: left; font-family: Helvetica, Arial, sans-serif; }
.training.page .mw-qa h3 { margin: 0; padding: 1.6rem 2.8rem; background: var(--mw-coral); color: #fff; font-size: 1.05rem; }
.training.page .mw-qa p { margin: 0; padding: 2.2rem 2.8rem; color: #444; font-size: 1.1rem; line-height: 1.5; }
@media (max-width: 800px) { .training.page .mw-faq { grid-template-columns: 1fr; } }
`;

fs.copyFileSync(jsxPath, jsxPath + '.bak');
fs.copyFileSync(cssPath, cssPath + '.bak');
fs.writeFileSync(jsxPath, jsx);
fs.writeFileSync(cssPath, css + styles);
console.log('Updated both files. Backups end in .bak');