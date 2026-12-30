import { useEffect, useState } from 'react';
import { upload } from '../../lib/wp.js';
import useTrainingSettings from '../../lib/useTrainingSettings.js';
import './page.css';

const BOOK_URL = 'https://pay.solarismypassion.com/checkout/product/d79fc15d-c9bc-44dc-a9d2-772e56f894a1?template=1';
const MAP_URL = 'https://maps.google.com/maps?q=Don%20Bosco%20Youth%20Centre%204%2C%20Koregoan%20Road%2C%20Koregoan%20Park%2C%20Pune%2C%20Maharashtra%20411001&t=m&z=10&output=embed&iwloc=near';

const HERO = ['001', '004', '003', '002', '005', '007'].map(
  (n) => `elementor/thumbs/v${n}-rybtpd1f77a8ey3t5k4v9yonao5eq2gaciyec6g24i.jpg`
);
const LOGOS = [
  ['2025/12/Gronsol-Logo-250x80-01.png', 'Gronsol'],
  ['2025/12/enicon.png', 'En-icon'],
  ['2025/12/Feston-logo-file-blue-1024x380-1.png', 'Feston'],
  ['2025/12/seleclogo.png', 'Selec'],
  ['2026/07/sunrack_technologies_logo-1.jpg', 'Sunrack Technologies'],
  ['2026/07/images.png', 'Manufacturer logo'],
];
const HIGHLIGHTS = [
  '15.58.33_154ad5cf', '17.20.35_adce7486', '17.20.35_54f6ddde', '17.20.35_c848417d',
  '17.20.35_c7ae4583', '17.20.35_a3100ebe', '17.20.35_144e8220', '17.20.35_83339bb5',
  '17.20.35_196331a5', '17.20.35_06e174a9', '17.20.35_7f49a4f3', '17.20.35_a36c3f2a',
  '17.20.35_0f681bac',
].map((id) => `2025/06/WhatsApp-Image-2025-06-10-at-${id}-768x512.jpg`);

const ICONS = {
  laptop: 'M4 5h16v11H4zM2 20h20',
  user: 'M12 3 5 6l7 3 7-3zM9 11a3 3 0 0 0 6 0M5 21c0-8 14-8 14 0z',
  rupee: 'M6 4h12M6 9h12M6 4h4c6 0 6 10 0 10H7l8 7',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2',
  arrow: 'M21 3 3 11l8 2 2 8z',
  cloud: 'M7 11a3 3 0 0 1 0-6 5 5 0 0 1 10 0 3 3 0 0 1 0 6zM12 11v9M9 11v5H4M15 11v5h5',
  panel: 'M5 3h14l2 12H3zM4 9h16M9 3 8 15M15 3l1 12M12 15v5M8 21h8',
};

const Icon = ({ name, className = 'bess-icon' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={className === 'bess-icon' ? 1.8 : 1.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);

function Slider({ items, perView = 1, delay = 5000, arrows = true, dots = true, className = '' }) {
  const [per, setPer] = useState(perView);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const last = Math.max(items.length - per, 0);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const update = () => setPer(query.matches ? 1 : perView);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [perView]);

  const move = (step) => setIndex((i) => {
    const next = Math.min(i, last) + step;
    if (next > last) return 0;
    return next < 0 ? last : next;
  });

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => move(1), delay);
    return () => clearTimeout(timer);
  }, [index, paused, last, delay]);

  const current = Math.min(index, last);

  return (
    <div className={`pst-slider ${className}`} style={{ '--per': per }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="pst-window">
        <div className="pst-track" style={{ transform: `translateX(-${current * (100 / per)}%)` }}>
          {items.map(([src, alt]) => (
            <div className="pst-slide" key={src}><img src={upload(src)} alt={alt} /></div>
          ))}
        </div>
      </div>
      {arrows && (
        <>
          <button type="button" className="pst-arrow" style={{ left: 0 }} onClick={() => move(-1)} aria-label="Previous">‹</button>
          <button type="button" className="pst-arrow" style={{ right: 0 }} onClick={() => move(1)} aria-label="Next">›</button>
        </>
      )}
      {dots && (
        <div className="pst-dots">
          {Array.from({ length: last + 1 }, (_, i) => (
            <button type="button" key={i} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`} aria-current={i === current} />
          ))}
        </div>
      )}
    </div>
  );
}

const Book = ({ light = false, href }) => (
  <a className={`bess-btn${light ? ' bess-btn-light' : ''}`} href={href} target="_blank" rel="noreferrer">BOOK YOUR SEAT</a>
);

const Topic = ({ title, text, className = '', icon, iconClass = '' }) => (
  <article className={`bess-day ${className}`}>
    {icon && <Icon name={icon} className={`pst-icon ${iconClass}`} />}
    <h3>{title}</h3>
    <p>{text}</p>
  </article>
);

const stats = (s) => [
  ['rupee', 'Training Fee', s.price],
  ['calendar', 'Date', s.startDate],
  ['clock', 'Training Duration', s.duration],
  ['arrow', 'Location', s.location],
];

const MICRO = 'Practical exposure to installing microinverters, ideal for module-level monitoring, safety, and performance optimization.';

export default function PracticalSolarTraining() {
  const { settings: s } = useTrainingSettings("practical-solar-training");
  return (
    <div className="bess pst">
      <section className="bess-hero" style={{ backgroundImage: 'url("/uploads/wp/2025/03/owHwWS3i9kWLlXYD1xRdLzP8Ms.png")' }}>
        <h1>Practical Solar Training</h1>
        <p className="bess-lead">Learn directly from MANUFACTURERS and INDUSTRY EXPERTS</p>
        <div className="bess-features">
          <span><Icon name="laptop" />Hands-on Sessions</span>
          <span><Icon name="user" />Limited Seats</span>
        </div>
        <Slider className="pst-hero-slider" delay={3000} dots={false}
          items={HERO.map((src) => [src, 'Trainees working with solar panels'])} />
        <div className="bess-hero-base">
          <svg className="bess-curve" viewBox="0 0 1180 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 4C200 0 700 0 1180 52V60H0Z" />
          </svg>
          <div className="bess-stats">
            {stats(s).map(([icon, label, value]) => (
              <div className="bess-stat" key={label}>
                <Icon name={icon} />
                <div><span>{label}</span><strong>{value}</strong></div>
              </div>
            ))}
          </div>
          <Book light href={s.bookingUrl} />
        </div>
      </section>

      <h2 className="bess-title">What You’ll Learn in This Training</h2>

      <section className="bess-curriculum">
        <div className="bess-col bess-col-mint">
          <Topic icon="cloud" title="On-grid Solar System" text="Hands-on training on how to install, wire, and commission on-grid systems, including inverter setup and net metering process." />
          <div className="bess-pair">
            <Topic className="bess-outline bess-white" title="Off-grid Solar System" text="Understand how to size and install standalone solar systems with battery banks—ideal for rural and backup applications." />
            <Topic className="bess-outline bess-white" title="Hybrid Solar System" text="Learn to configure systems that combine grid + battery power, with load management during outages and peak usage." />
          </div>
          <Topic className="bess-outline bess-white" title="Solar Cooker & Dryer" text={MICRO} />
        </div>
        <div className="bess-col">
          <Topic className="bess-mint" icon="panel" iconClass="pst-icon-small" title="Microinverters" text={MICRO} />
          <div className="bess-pair">
            <Topic className="bess-outline" title="Solar Water Pump (VFD)" text="Learn the installation and integration of solar water pumps and VFDs for reliable and energy-efficient operations." />
            <Topic className="bess-mint" title="Solar Water Heater Setup" text="Train on assembling and installing solar water heating systems, including plumbing, tilt angle, and system insulation." />
          </div>
          <Topic className="bess-mint" title="Factory Visit" text="We will also visit the Solac inverter factory." />
          <Book href={s.bookingUrl} />
        </div>
      </section>

      <section className="bess-wave pst-location">
        <h2>Learn by <em><strong>Doing</strong>.</em> Power the Future.</h2>
        <h2>Training Location</h2>
        <div className="pst-place">
          <p className="pst-address"><strong>ADDRESS: </strong>Don Bosco Youth Centre, Koregaon Road, Koregaon Park, Pune, Maharashtra – 411001</p>
          <iframe src={MAP_URL} title="Location map" loading="lazy" />
        </div>
        <div className="pst-photos">
          {['2026/07/images-3.jpg', '2026/07/don-bosco-youth-centre-koregaon-park-pune-churches-ke3aj61uwm.avif', '2026/07/images-4.jpg'].map((src) => (
            <img key={src} src={upload(src)} alt="Don Bosco Youth Centre, Pune" loading="lazy" />
          ))}
        </div>
      </section>

      <section className="pst-showcase">
        <h2 className="bess-title">Learn From Manufacturers</h2>
        <p className="pst-intro">Our solar training empowers you to learn directly from manufacturers—mastering cutting-edge techniques, troubleshooting real-world challenges, and staying ahead in the renewable energy industry.</p>
        <Slider className="pst-logos" perView={3} items={LOGOS} />
        <Book href={s.bookingUrl} />
        <h2 className="bess-title pst-second-title">Practical Training Highlights</h2>
        <Slider className="pst-highlights" perView={3} arrows={false}
          items={HIGHLIGHTS.map((src) => [src, 'Practical training session'])} />
      </section>
    </div>
  );
}