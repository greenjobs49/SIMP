import { useEffect, useState } from 'react';
import { upload } from '../../lib/wp.js';
import './training.css';
import './page.css';
import useTrainingSettings from "../../lib/useTrainingSettings";

const weeklyCurriculum = [
  { title: 'First Week', topics: ['Why Solar? Business & Job Opportunities in Solar Industry', 'Basics of Electronics & Components of Grid-Connected Rooftop Solar (GCRT)', 'Solar Modules – Types, Certifications, ALMM, DCR, IV Curve, Specifications & Pricing', 'Solar Inverters – Types, Selection, Design, Specifications & Pricing', 'Mounting Structures – Types, Standards, Selection & Cost', 'Balance of System (BOS) – DC & AC Wiring, ACDB/DCDB Selection & Sizing', 'Metering Arrangements – Net, Gross, Behind-the-Meter, Open Access, VNM, GNM'] },
  { title: 'Second Week', topics: ['Maintenance & Safety – On-Grid, Off-Grid, Hybrid & Thermal Systems', 'Bill Analysis – Domestic Load & System Sizing', 'Bill Analysis – Commercial Load, TOD Billing & System Sizing', 'Site Selection, Load Types & Online Application for Non-Subsidy Projects', 'System Sizing & Designing – 1-10 kW GCRT (Practical Approach)'] },
  { title: 'Third Week', topics: ['System Sizing & Designing – 25-50 kW GCRT (Tin Roof & Ground Mounted)', 'PM Surya Ghar Vendor Registration – Steps, Documents & FAQs', 'Online Processing of Subsidy Orders – Step-by-Step Guide with Example', 'Offline Installation Process – Documentation, Billing, Inspection & Safety', 'Business Registration, Loans & Financing for Solar Business', 'Taxation – GST Codes, Benefits & Depreciation in Solar Business'] },
  { title: 'Fourth Week', topics: ['Solar Industry Ecosystem – Associations, Communities & Networking', 'Basics of Digital Marketing for Solar Business Growth', 'Case Studies – Real-World Solar Business Success Stories', 'Q&A & Doubt Clearing Session', 'Final Closing & Next Steps'] }
];

const practicalCurriculum = [
  { title: 'Day 1', topics: ['Explore different types of solar energy products and their applications', 'Practical demonstration of On-Grid, Off-Grid, Solar Street Lights (SSL), Solar Home Kits (SHK), and Solar Water Heaters (SWH)', 'Hands-on experience with electrical concepts – Series & Parallel Connections, Shadow Effect, Module Mismatch', 'Checking solar panel orientation, angle, and direction for maximum efficiency', 'Measuring electrical parameters – Voltage, Current, and Resistance', 'Live demonstration of a solar cooker – Enjoy snacks cooked on it!'] },
  { title: 'Day 2', topics: ['Introduction to installation tools, safety measures, and maintenance equipment', 'Understanding and identifying Solar PV components – Modules, Inverters, Structures & BOS', 'System Design – String Layout, Wire Selection, MC4 Crimping & Connections', 'System Inspection – Checking Connections & Ensuring Proper Working', 'Hands-on assembly & installation of a 15 kW On-Grid Rooftop Solar System', 'Live solar cooking session – Snacks served fresh from a solar cooker'] },
  { title: 'Day 3', topics: ['Installation of a 3 kW Off-Grid Rooftop Solar System', 'Installation of a 3 kW Hybrid Solar System', 'Setting up a Behind-the-Meter Solar System', 'Practical installation of DG-PV Synchronization System', 'Installation of Solar Pump & Solar-Powered Aata Chakki', 'Installation of a Solar Street Light', 'Solar cooking session – Fresh snacks cooked using solar energy'] },
  { title: 'Day 4', topics: ['Introduction to Green Hydrogen & its Applications', 'Understanding the working and use of Rheostat in Solar Systems', 'IV Tester – Where and how it is used in solar testing', 'Thermal Imaging – Importance & Practical Usage in Solar Installations', 'Remote Monitoring & SCADA Systems – How to track solar system performance', 'Solar cooking session – Snacks cooked using solar technology'] },
  { title: 'Day 5', topics: ['Interactive Q&A session – Addressing doubts & real-world challenges', 'Certificate Distribution to participants', 'Thank You Note & Future Opportunities Discussion'] }
];

const instructors = [
  ['Amit Suman Thussu', 'CMO', 'Feston (SEV)', '5'], ['Shivam Singh', 'Marketing Head', 'Solar Is My Passion', '6'],
  ['Shweta Mishra', 'Founder', 'Solar Mastery School'], ['Sachin Jagtap', 'Founder', 'Sailee Electricals'],
  ['Ibrahim Kadriinamdar', 'Sales Head', 'Solar Planet', '4'], ['Akshay Dehedkar', 'Technical Head', 'Deye Inverter', '3'],
  ['Kamlesh Kataria', 'COO', 'Kalpa Power', 'Untitled-design-2'], ['Vasim Naik', 'Founder', 'Hindustan Solar', 'Untitled-design-3']
];

const wa = (n, size = '-1024x682') => `2026/06/WhatsApp-Image-2026-06-19-at-11.20.04-AM${n ? `-${n}` : ''}${size}.jpeg`;
const v = (n) => `2025/05/v00${n}-1024x576.jpg`;
const aboutPhotos = [wa(8), wa(5), wa(7), ...[7, 5, 2, 3, 4, 1].map(v), wa(1), wa(2)];
const cubePhotos = [wa(4, ''), wa(6, ''), '2025/06/WhatsApp-Image-2025-06-10-at-17.20.35_c848417d.jpg', ...['-02', '-05', '-07', '-06', ''].map((n) => `2025/05/Squire-size${n}.jpg`)];
const highlightPhotos = [...[7, 5, 2, 3, 4, 1].map(v), ...[8, 7, 6, 5, 4, 3, 2, 1, 0].map((n) => wa(n))];

const faqs = [
  ['Is there any previous experience, special qualification required for this training?', 'No age limit, No previous experience. No special qualification required to join this course, though there will be initial screening of candidates. Basically, our ideas or expectations should match. The main intention is to have a structured training from the experts of industry.', 'Understand the policy procedure and guidelines of govt to promote solar industry.'],
  ['What we will get in these classes?', 'After completing this training or while training phase you will get the relevant manuals, E-books, policy procedure updates, Interaction with experts.', 'Promotional video on our channel about your activities', 'Entry in our community: Solar Is My Passion (all contacts/all students group)', 'You will get to know the manufacturers / dealers and associates of this industry'],
  ['Will we get any certificate after the classes?', 'Yes, you will get a certificate of participation at the end of the course.'],
  ['Fees of the training?', 'Solar Installation Training, Practical + Online Sessions ₹42,000/-', 'Online Sessions ₹30,000 (Inclusive GST)'],
  ['What if I don’t want to continue the training?', 'You are requested to think twice before joining these classes, but its your option to attend / continue the classes.'],
  ['Can we bring our friend’s in the classes?', 'No, there is no scope for proxy attendance, as we keep on checking the participants from the webcam. only registered students can join / attend these classes.'],
  ['Can I get the refund of my fees?', 'As seats are Limited ones you booked the seat no refund wil be available'],
  ['Will the students get dedicated support on quotation / design/ sizing after the classes or during the classes?', 'The main intention of this training is to equip you on all these activities, quotation preparation / DPR/ drawing / designing/ sizing will be taught in the training tenure, so first you have to complete the training and after that we are sure that you will be capable of doing all these activities on by yourself.', 'Though you will be a part of our “Solar Is My Passion “group and you can ask / demand for any support from our earlier batch students / experts.', 'For that the rule of thumb is “you have to talk and keep relations to get some support”'],
  ['What is the batch intake?', 'Yes the max number of participants is fixed , its max 50 no’s, so first come first join formula is also applicable'],
  ['Will the assistance for business setup will also be provided?', 'Yes, we have Industry collaboration with almost all big giants in Solar Industry & we can surely help you to get Dealership & Distributorship in your city. We also help you in all business documentation.']
];

const green = 'rgb(97, 206, 112)';
const plans = [
  { title: 'Online Solar Training', currency: '₹', amount: '32,000', features: [['40 Days Online Sessions', true], ['Access to recorded Sessions', true], ['5 Days Practical Sessions', false]], id: '5f8af9fe-fc7c-4aad-8320-52ede7aca5aa', button: 'ENQUIRE NOW', color: green },
  { title: 'Practical + Online Solar Training', currency: '₨', amount: '42,000', featured: true, features: [['5 Days Practical Sessions', true], ['40 Days Online Sessions', true], ['Access to Recorded Sessions', true]], button: 'BOOK YOUR SEAT' },
  { title: 'Recorded Sessions', currency: '₹', amount: '28,000', features: [['40 Recorded Sessions', true], ['Access to our community', true], ['5 Days Practical Sessions', false]], id: '23e599b7-55de-4cf9-90c8-29b83335f642', button: 'PURCHASE NOW', color: green }
];

const mod = (a, n) => ((a % n) + n) % n;
const isMobile = () => window.matchMedia('(max-width: 600px)').matches;

function useAutoplay(step, index, paused) {
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(step, 5000);
    return () => clearTimeout(timer);
  }, [index, paused]);
}

function Carousel({ images, items, render, per: wanted = 1, arrows = false }) {
  const list = items || images;
  const [per] = useState(() => (isMobile() ? 1 : wanted));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (d) => setIndex((i) => mod(i + d, list.length));
  useAutoplay(() => go(1), index, paused);
  const draw = render || ((path) => <img className="slide-photo" src={upload(path)} alt="" />);

  return (
    <div className={`pst-slider ${arrows ? 'with-arrows' : ''}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {arrows && <button type="button" className="pst-arrow prev" aria-label="Previous" onClick={() => go(-1)}>←</button>}
      <div className="pst-window">
        <div className="pst-track" style={{ '--per': per, transform: `translateX(-${(index * 100) / per}%)` }}>
          {[...list, ...list.slice(0, per - 1)].map((item, i) => (
            <div className="pst-slide" key={i}>{draw(item)}</div>
          ))}
        </div>
      </div>
      {arrows && <button type="button" className="pst-arrow next" aria-label="Next" onClick={() => go(1)}>→</button>}
      <div className="pst-dots">
        {list.map((_, i) => (
          <button key={i} type="button" aria-label={`Slide ${i + 1}`} aria-current={index === i} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}

function Cube({ images }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useAutoplay(() => setIndex((i) => i + 1), index, paused);

  return (
    <div className="cube" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="cube-ring" style={{ transform: `translateZ(-50cqw) rotateY(${-90 * index}deg)` }}>
        {[0, 1, 2, 3].map((face) => {
          const position = index - 1 + mod(face - index + 1, 4);
          return (
            <img key={face} src={upload(images[mod(position, images.length)])} alt="" style={{ transform: `rotateY(${90 * face}deg) translateZ(50cqw)` }} />
          );
        })}
      </div>
      <button type="button" className="pst-arrow prev" aria-label="Previous photo" onClick={() => setIndex(index - 1)}>‹</button>
      <button type="button" className="pst-arrow next" aria-label="Next photo" onClick={() => setIndex(index + 1)}>›</button>
    </div>
  );
}

function VideoCover() {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return <iframe className="video" src="https://www.youtube-nocookie.com/embed/z98Oor4ic_E?rel=0&autoplay=1" title="Training video" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />;
  }
  return (
    <button type="button" className="video cover" aria-label="Play video" onClick={() => setPlaying(true)} style={{ backgroundImage: `url("${upload('2025/03/Solar-Training.webp')}")` }}>
      <span>▶</span>
    </button>
  );
}

const messages = ['Start Your Own Solar Business', 'Limited to Just 40 Seats!', 'Learn, Network, Grow with Industry Experts', 'Master Solar Installations, Policies & Business Strategies'];

function Marquee() {
  return ['#fff', 'transparent'].map((color) => (
    <p className="strip" key={color} style={{ color }}>
      {[...messages, ...messages].map((text, i) => (
        <span key={i}>{text}<b aria-hidden="true">▦</b></span>
      ))}
    </p>
  ));
}

const students = [
  ['Monica Rao', 'Global Solution', '2026/07/Untitled-design-2.png'],
  ['Mayank Mishra', 'Solaris Technologies', '2026/06/WhatsApp-Image-2024-04-27-at-18.28.06_e6ec297e-300x298-1-e1782813098317.jpg'],
  ['Prasanta Kumar Sabat', 'Saicons Solar Engineering', '2026/06/igrow-300x300-1-e1782812970691.webp'],
  ['Vinay KN', 'Maruthi Electrical & Building Automation', '2026/07/Student-of-solar-training-batch-13.png'],
  ['Viswanath Nawale', 'Rajkanya Solar Energy', '2026/07/Untitled-design.png'],
  ['Chatrapal Patel', 'Maa Sharda Construction', '2026/07/Chatrapal-Patel-solar-tarining-student.jpg']
];

function Student([name, company, image]) {
  return (
    <div className="student">
      <img src={upload(image)} alt={name} />
      <div className="instructor-quote" aria-hidden="true">”</div>
      <h3>{name}</h3>
      <strong>Founder</strong>
      <p>{company}</p>
    </div>
  );
}

function CurriculumTabs({ items, practical = false }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`curriculum-tabs ${practical ? 'practical-tabs' : ''}`}>
      <div className="curriculum-nav" role="tablist">
        {items.map((item, i) => (
          <button key={item.title} type="button" role="tab" aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => setActive(i)}>{item.title}</button>
        ))}
      </div>
      <div className="curriculum-content" role="tabpanel">
        <ul>{items[active].topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
      </div>
    </div>
  );
}

function Instructor([name, role, company, image]) {
  return (
    <article className="instructor-card">
      <div className="instructor-image">
        {image ? <img src={upload(`2025/05/${image}.jpg`)} alt={name} /> : <div className="instructor-placeholder">{name.split(' ').map((p) => p[0]).join('')}</div>}
      </div>
      <div className="instructor-quote" aria-hidden="true">”</div>
      <h3>{name}</h3><strong>{role}</strong><p>{company}</p>
    </article>
  );
}


function CTA({
  children = "ENQUIRE NOW",
  id = "186e8ebf-d0d5-475b-b549-612200c921a9",
  url,
  color = "rgb(20, 227, 157)",
}) {
  const checkoutUrl =
    url ||
    `https://pay.solarismypassion.com/checkout/product/${id}?template=1`;

  return (
    <a
      className="cta"
      href={checkoutUrl}
      target="_blank"
      rel="noreferrer"
      style={{ background: color, color: "#fff" }}
    >
      {children}
    </a>
  );
}


const white = { color: '#fff' };
const blue = { backgroundColor: 'rgb(0, 90, 148)' };
const mint = { backgroundColor: 'rgb(205, 253, 254)' };
const two = { '--n': 2 };
const Audience = ({ title, text, style }) => (
  <div className="stack" style={style}><div><p>{title}</p></div><div><p>{text}</p></div></div>
);

export default function SolarInstallationTraining() {
  const { settings } = useTrainingSettings("solar-installation-training");
  const amounts = [settings.onlinePrice, settings.price, settings.recordedPrice];
  return (
    <div className="training page">
      <div className="stack" style={{ backgroundImage: 'radial-gradient(at 50% 0%, rgb(65, 105, 225) 0%, rgb(7, 26, 52) 42%)' }}>
        <div className="stack">
          <h1 className="hero-heading">
            <span className="hero-heading-prefix">Solar Training for</span>
            <span className="hero-rotating"><span>Solar Installation</span><span>Solar Business</span><span>Business Expansion</span></span>
          </h1>
          <div className="split" style={two}>
            <VideoCover />
            <div className="stack">
              <div style={white}><p>Join our 5-day practical 40+ days online certification course for a deep dive into solar energy. Learn theory and hands-on installation from industry experts. Perfect for beginners and professionals.</p></div>
              <CTA url={settings.bookingUrl}>ENQUIRE NOW ➤<small>Limited Seats!</small></CTA>
            </div>
          </div>
          <div className="split" style={{ "--n": 4 }}>
            {[
              `Starting From ${settings.startDate}`,
              `Fee: ₹${settings.price} (Inclusive GST)`,
              settings.duration,
              `Timings: ${settings.timings}`,
            ].map((t) => (
              <div key={t} style={white}>
                <p>{t}</p>
              </div>
            ))}
          </div>
          <CTA url={settings.bookingUrl}>{settings.offerText}</CTA>
        </div>
      </div>

      <div className="stack">
        <h2>About the Solar PV Rooftop Installation Training Course</h2>
        <div><p>Solar energy is booming, and this is the perfect time to build a successful solar business. Our <strong>Solar PV Rooftop Installation Training</strong> is designed to equip you with the knowledge and strategies needed to start, manage, and grow your solar business.</p></div>
        <div className="split" style={two}>
          <div>
            <h4><strong>Why Join This Training?</strong></h4>
            <ul>{['Learn how to set up and scale a profitable solar business', 'Understand government policies, subsidies & approvals', 'Master solar system design, sales, and project execution', 'Gain insights from industry experts & real case studies', 'Get exclusive business strategies to generate leads & close deals', 'Network with professionals & build valuable industry connections'].map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <Carousel images={aboutPhotos} />
        </div>
        <CTA url={settings.bookingUrl} />
        <div><p>All of this, backed by more than a <em>decade of experience</em>, is bound to get you results!</p></div>
      </div>

      <div className="stack" style={blue}>
        <div className="stack">
          <h2 style={white}>Solar PV Rooftop Installation Training Course Curriculum</h2>
          <CurriculumTabs items={weeklyCurriculum} />
          <h2 className="curriculum-subheading" style={white}>Practical Solar Training</h2>
          <div className="practical-layout">
            <CurriculumTabs items={practicalCurriculum} practical />
            <Cube images={cubePhotos} />
          </div>
          <CTA url={settings.bookingUrl} />
        </div>
      </div>

      <section className="instructors-section">
        <h2>Meet Your Instructors</h2>
        <Carousel arrows per={3} items={instructors} render={Instructor} />
      </section>

      <h2>Who is this training for?</h2>
      <div className="split" style={two}>
        <div className="stack" style={mint}>
          <Audience style={mint} title="Solar Enthusiasts" text="Turn your passion into expertise with in-depth solar knowledge, practical skills, and real-world insights to confidently step into the solar energy industry." />
          <div className="split" style={two}>
            <Audience title="Entrepreneurs" text="Scale your solar business with expert insights and proven strategies." />
            <Audience title="Start-ups" text="Fast-track your solar start-up journey with practical training and networking." />
          </div>
        </div>
        <div className="stack">
          <div className="split" style={two}>
            <Audience title="Government Officials" text="Understand policies, programs, and drive impactful solar initiatives." />
            <Audience style={mint} title="Any Graduates" text="Kickstart your career in the booming solar industry with hands-on skills." />
          </div>
          <Audience style={mint} title="Faculties from Universities/Colleges/ITIs" text="Upgrade your curriculum with the latest solar technologies and trends." />
          <CTA url={settings.bookingUrl} />
        </div>
      </div>

      <div className="stack" style={{ backgroundColor: 'rgb(0, 55, 117)' }}>
        <div className="stack"><Marquee /></div>
      </div>

      <div className="split" style={two}>
        <div className="stack">
          <h2>MEET YOUR HOST</h2>
          <h2>Mr. Ajit Bahadur</h2>
          <div><p>Ajit Bahadur, the founder of “Solar Is My Passion” and he is a visionary leader dedicated to advancing solar energy. With extensive experience and a deep commitment to sustainability, he has become a prominent figure in the solar industry. Ajit’s passion for clean energy drives him to educate and inspire the next generation of solar professionals, making significant strides in promoting renewable energy solutions.</p></div>
          <CTA url={settings.bookingUrl} />
        </div>
        <img src={upload('2025/05/kw-to-mw-solar-training-host-ajit-bahadur-654x1024-1-e1752301131980.webp')} alt="Ajit Bahadur" />
      </div>

      <div className="stack" style={blue}>
        <div className="stack">
          <div style={white}><p>Learn by <em><strong>Doing</strong>.</em> Power the Future.</p></div>
          <div style={white}><p>Training Location</p></div>
          <div className="split" style={two}>
            <div style={white}><p><strong>ADDRESS: </strong>Don Bosco Youth Centre, Koregoan Road, Koregoan Park, Pune, Maharashtra – 411001</p></div>
            <iframe className="map" title="Location map" src="https://maps.google.com/maps?q=Don%20Bosco%20Youth%20Centre%204%2C%20Koregoan%20Road%2C%20Koregoan%20Park%2C%20Pune%2C%20Maharashtra%20411001&t=m&z=10&output=embed&iwloc=near" />
          </div>
          <div className="split" style={{ '--n': 3 }}>
            {['images-3.jpg', 'don-bosco-youth-centre-koregaon-park-pune-churches-ke3aj61uwm.avif', 'images-4.jpg'].map((f) => <img key={f} src={upload(`2026/07/${f}`)} alt="Don Bosco Youth Centre" />)}
          </div>
        </div>
      </div>

      <div className="split" style={two}>
        <div className="stack">
          <h2>Our Students Portfolio</h2>
          <div><p>We’re incredibly proud of our students! Over 1500+ of them have graduated from our solar energy training program, and they’re already making waves in the industry. Here, you can explore their amazing projects and achievements testament to the exciting careers solar power offers. We’re passionate about equipping the next generation with the skills to build a brighter, more sustainable future, powered by the sun!</p></div>
        </div>
        <Carousel per={2} items={students} render={Student} />
      </div>

      <h2>Course Fee</h2>
      <div className="split" style={{ '--n': 3 }}>
        {plans.map(({ title, currency, amount, featured, features, id, button, color }, n) => (
          <div key={title} className={`price-card ${featured ? 'featured' : ''}`}>
            <h3>{title}</h3>
            <p className="amount"><sup>{currency}</sup>{amounts[n]}/-</p>
            <ul>{features.map(([text, included]) => <li key={text} className={included ? 'yes' : 'no'}>{text}</li>)}</ul>
            <CTA id={id} url={featured ? settings.bookingUrl : undefined} color={color}>{button}</CTA>
          </div>
        ))}
      </div>

      <div className="stack">
        <h2>Practical Training Highlights</h2>
        <Carousel per={4} images={highlightPhotos} />
      </div>

      <div className="faq">
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {faqs.map(([question, ...answers], i) => (
            <details key={question} name="training-faq" open={i === 0}>
              <summary>{question}</summary>
              <div className="faq-answer">{(question === 'Fees of the training?' ? [`Practical + Online Sessions ₹${settings.price}/-`, `Online Sessions ₹${settings.onlinePrice}/-`] : answers).map((a) => <p key={a}>{a}</p>)}</div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}