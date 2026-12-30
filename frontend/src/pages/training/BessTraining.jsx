import { upload } from '../../lib/wp.js';
import useTrainingSettings from '../../lib/useTrainingSettings.js';
import './page.css';

const JOIN_URL = 'https://pay.solarismypassion.com/checkout/product/db8aaeaa-1d54-4702-98e0-3e44bf9eea3e?template=1';

const ICONS = {
  laptop: <><rect x="4" y="5" width="16" height="11" rx="1" /><path d="M2 20h20" /></>,
  user: <><path d="M12 3 5 6l7 3 7-3z" /><circle cx="12" cy="11" r="3" /><path d="M5 21c0-8 14-8 14 0z" /></>,
  devices: <><path d="M15 6H4v11h9M2 20h11" /><rect x="16" y="9" width="6" height="11" rx="1" /></>,
  rupee: <path d="M6 4h12M6 9h12M6 4h4c6 0 6 10 0 10H7l8 7" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cloud: <><path d="M7 11a3 3 0 0 1 0-6 5 5 0 0 1 10 0 3 3 0 0 1 0 6z" /><path d="M12 11v8M9 11v5H5M15 11v5h4" /><circle cx="3.5" cy="16" r="1.5" /><circle cx="20.5" cy="16" r="1.5" /><circle cx="12" cy="20.5" r="1.5" /></>,
};

const Icon = ({ name, className = '' }) => (
  <svg className={`bess-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

const JoinButton = ({ light = false, href }) => (
  <a className={`bess-btn${light ? ' bess-btn-light' : ''}`} href={href} target="_blank" rel="noreferrer">
    JOIN NOW
  </a>
);

const Day = ({ title, items, className = '', children }) => (
  <article className={`bess-day ${className}`}>
    {children}
    <h3>{title}</h3>
    <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
  </article>
);

const stats = (s) => [
  ['devices', 'Starting From', s.startDate],
  ['rupee', 'Training Fee', s.price],
  ['clock', 'Training Duration', s.duration],
  ['laptop', 'Sessions Time', s.timings],
];

const INSTRUCTORS = [
  {
    name: 'Dr. Bhawani Singh Rathore',
    image: 'elementor/thumbs/Untitled-design-11-rybtpioeifezxgcvsqouyzwxsyzhaw3sf9ph5yx408.png',
    bio: <><strong>Dr. Bhawani Singh Rathore</strong> is a <strong>Global BESS Expert, PSSC Certified Master Renewable Energy Trainer and Consultant</strong>, bringing valuable industry knowledge and practical insights into <strong>Battery Energy Storage Systems (BESS)</strong>.</>,
  },
  {
    name: 'Mr. Anuj Jain',
    image: 'elementor/thumbs/Untitled-design-13-rybtpioeifezxgcvsqouyzwxsyzhaw3sf9ph5yx408.png',
    bio: <><strong>Mr. Anuj Jain</strong>, an <strong>IIT Roorkee (’18) alumnus</strong>, works at the intersection of business and technology, building ventures from scratch. He is currently building <strong>Voltra</strong> to transform <strong>India’s battery storage</strong> landscape.</>,
  },
  {
    name: 'Mr. Prabagaran Parameshwaran',
    image: 'elementor/thumbs/Enroll-Now-16-rybtpgsq4rcfa8fm3pvlu0e0m78qvhwbr0ei7ezwco.webp',
    bio: <><strong>Mr. Prabagaran Parameshwaran</strong>, Product Head at <strong>Feston SEV</strong>, is a Battery MBA expert with 14+ years of experience in <strong>Battery Energy Storage System (BESS), hybrid inverters, and EV charging infrastructure</strong>.</>,
  },
];

const Reason = ({ title, text, className = '' }) => (
  <div className={`bess-reason ${className}`}>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

export default function BessTraining() {
  const { settings: s } = useTrainingSettings("bess-training");
  return (
    <div className="bess">
      <section className="bess-hero" style={{ backgroundImage: 'url("/uploads/wp/2025/03/owHwWS3i9kWLlXYD1xRdLzP8Ms.png")' }}>
        <h1>Master BESS in Just Two Weeks!</h1>
        <p className="bess-lead">Learn how Battery Energy Storage Systems are transforming renewables, grids &amp; industries worldwide.</p>
        <div className="bess-features">
          <span><Icon name="laptop" />Live Session</span>
          <span><Icon name="user" />Limited Seats</span>
        </div>
        <img className="bess-hero-img" src={upload('2026/10/Battery-Energy-Storage-system-Training-400x250.png')} alt="Battery energy storage containers with solar panels and wind turbines" />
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
          <JoinButton href={s.bookingUrl} />
        </div>
      </section>

      <h2 className="bess-title">What You’ll Learn in This Masterclass</h2>

      <section className="bess-curriculum">
        <div className="bess-col bess-col-mint">
          <Day title="Day 1. Battery Basics, Technology & Fundamentals"
            items={['Introduction to BESS', 'Battery Fundamentals', 'Types of Battery Technologies', 'Key Components of BESS', 'Applications & Use Cases']}>
            <Icon name="cloud" className="bess-cloud" />
          </Day>
          <div className="bess-pair">
            <Day className="bess-outline bess-white" title="Day 2. Policy & Procedures in Maharashtra"
              items={['Overview of Maharashtra Policies', 'Regulatory Framework', 'Approvals & Documentation', 'Grid Connectivity Procedures', 'Important Government Schemes & Incentives']} />
            <Day className="bess-outline bess-white" title="Day 3. Economics of BESS in Maharashtra"
              items={['Cost Components of BESS', 'Savings & Revenue Streams Financial Analysis', 'ROI & Payback Period', 'Incentives & Subsidies Impact']} />
          </div>
        </div>

        <div className="bess-col">
          <Day className="bess-mint" title="Day 4. How to Read Battery Inverter Data Sheet"
            items={['LV / HV – Selection Criteria', 'Cell – Battery – Pack', 'Key Parameters Explained', 'Points to be Considered', 'Selection Criteria', 'Key Parameters Explained', 'Points to be Considered']} />
          <div className="bess-pair">
            <Day className="bess-outline" title="Day 5. System, Sizing, Designing for Domestic BESS System"
              items={['Understanding Requirement', 'Understanding Policy', 'Understanding Bill', 'Load Analysis', 'System Sizing & Selection', 'Design Considerations']} />
            <Day className="bess-outline" title="Day 6. Case Studies On Battery Energy Storage System"
              items={['Petrol Pump', 'Resort', 'Off Grid Bungalow', '5kw Load 3 AC', 'Small Office Load', 'Cost & Payback Calculation']} />
          </div>
          <Day className="bess-mint" title="Day 7. Topic As Per Demand"
            items={['Advanced Topics', 'Troubleshooting & Maintenance', 'BMS & EMS Overview', 'Safety Standards & Best Practices', 'Q&A / Discussion']} />
          <JoinButton href={s.bookingUrl} />
        </div>
      </section>

      <section className="bess-wave">
        <p>Be at the <em>Heart of the Energy</em> Revolution with BESS</p>
      </section>

      <section className="bess-instructors">
        <h2 className="bess-title">Meet Your Masterclass Instructors</h2>
        <div className="bess-people">
          {INSTRUCTORS.map((person) => (
            <figure key={person.name}>
              <img src={upload(person.image)} alt={person.name} loading="lazy" />
              <figcaption>{person.bio}</figcaption>
            </figure>
          ))}
        </div>
        <JoinButton href={s.bookingUrl} />
      </section>

      <section className="bess-why">
        <h2 className="bess-title">Why Should You Join This Masterclass?</h2>
        <div className="bess-why-grid">
          <div className="bess-why-col">
            <img className="bess-shield" src={upload('elementor/thumbs/Untitled-design-9-rybtpd19pusu8lfassao5l52cy7zhnvvk51ds6nweo.png')} alt="" loading="lazy" />
            <div className="bess-pair">
              <Reason title="Master the Future of Energy" text="Learn how BESS is revolutionizing renewables, EVs, and grid stability." />
              <Reason title="Career-Boosting Knowledge" text="Position yourself for high-demand roles in the booming energy storage sector." />
            </div>
          </div>
          <div className="bess-why-col">
            <div className="bess-pair">
              <Reason title="Learn from the Best" text="Get direct insights from Dr. Bhawani Singh Rathore and Mr. Prabagaran Parameshwaran" />
              <Reason title="Two Weeks, Maximum Impact" text="Live interactive sessions designed to deliver practical, market-ready skills fast." />
            </div>
            <div>
              <Reason className="bess-cert" title="Stand Out with Certification" text="Gain credibility and showcase your expertise in a billion-dollar industry." />
              <div className="bess-cta-strip"><JoinButton light href={s.bookingUrl} /></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}