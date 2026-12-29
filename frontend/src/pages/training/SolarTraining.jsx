import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { upload } from '../../lib/wp.js';
import './training.css';

const words = ['Solar Business', 'MW Projects', 'BESS', 'VNM', 'Solar GST', 'Vendor Registration'];
const courses = [
  ['1.jpg', 'solar-installation-training', 'Solar Installation Training'],
  ['2.jpg', 'mw-solar-training', 'MW Solar Training'],
  ['4.jpg', 'bess-training', 'BESS Training'],
  ['3.jpg', 'solar-vendor-registration', 'Solar Vendor Registration'],
  ['virtual-net-metering-training.jpg', 'virtual-net-metering', 'Virtual Net Metering'],
  ['solar-gst-masterclass.jpg', 'solar-gst', 'Solar GST Masterclass']
];
const why = [
  ['Most Trusted Channel', 'Learn from India’s leading solar education platform.'],
  ['On-Demand Courses', 'Access training anytime, anywhere at your convenience.'],
  ['Live Group Sessions', 'Join expert-led live sessions, ask questions, and get real-time industry insights.'],
  ['Community Learning', 'Connect, discuss, and grow with like-minded professionals.'],
  ['Practical & Affordable', 'Industry-focused training at budget-friendly prices.'],
  ['1 Year of Free Access', 'Revisit and revise your lessons anytime for a full year.']
];
const audience = [
  ['Students & Career Seekers', 'Build a strong career in the booming solar industry.'],
  ['Aspiring Solar Entrepreneurs', 'Learn how to start and grow a profitable solar business.'],
  ['EPC Contractors & Installers', 'Gain technical expertise to improve your solar project execution.'],
  ['Students & Job Seekers', 'Build a strong career in the booming solar industry.'],
  ['Business Owners & Investors', 'We only make courses that give you actionable steps at an affordable price.'],
  ['Solar Enthusiasts & Learners', 'Anyone passionate about solar energy and looking to expand their knowledge.']
];
const features = [
  ['Instructional Support from Live Instructors', 'Our online courses are taught by industry expert instructors who are actively working in the solar industry.'],
  ['Online Forums & Discussions', 'Watch the same instructor teach the same curriculum as in our in-person classes, through streaming video.'],
  ['Comprehensive Knowledge', 'Our curriculum goes deep into On-Grid projects: system design, component selection and grid integration.'],
  ['Engaging Exercises & Lab Video Examples', 'Lab facility videos and exercises help you learn the theory by seeing and doing.'],
  ['Test Your Technical Knowledge', 'Lesson quizzes help you learn the content and show your level of understanding.'],
  ['Help-desk Technical Support', 'Our Help-desk team can help with internet, computer or browser issues.']
];
const clips = [
  ...['15.58.33_154ad5cf', '17.20.35_adce7486', '17.20.35_7f49a4f3', '17.20.35_a36c3f2a', '17.20.35_a3100ebe']
    .map(n => `2025/06/WhatsApp-Image-2025-06-10-at-${n}-1024x682.jpg`),
  ...['-3', '-7', '-8'].map(n => `2026/06/WhatsApp-Image-2026-06-19-at-11.20.04-AM${n}-1024x682.jpeg`)
];
const social = [
  ['YouTube', 'https://www.youtube.com/@Solarismypassion'],
  ['LinkedIn', 'https://www.linkedin.com/company/solarisourpassion'],
  ['Facebook', 'https://www.facebook.com/solarisourpassion/'],
  ['Instagram', 'https://www.instagram.com/solarismypassion/']
];

const Cards = ({ items, className }) => (
  <div className="cols">
    {items.map(([title, text]) => <div key={title} className={className}><h3>{title}</h3><p>{text}</p></div>)}
  </div>
);

export default function SolarTraining() {
  const [word, setWord] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setWord(w => (w + 1) % words.length), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="training">
      <section className="intro">
        <h1>Solar Training for <span>{words[word]}</span></h1>
        <p>Years of experience crunched into our solar training programs!</p>
        <div className="row">
          {['Lifetime Access', 'Live Sessions', '1500+ Students Trained'].map(t => <div key={t} className="pill">{t}</div>)}
        </div>
      </section>
        <section className="video">
        <iframe
            src="https://www.youtube-nocookie.com/embed/z98Oor4ic_E?rel=0"
            title="Solar training video"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
        />
        </section>
      <section>
        <h2>Our Courses</h2>
        <div className="courses">
          {courses.map(([image, slug, name]) => (
            <Link key={slug} to={`/${slug}/`}><img src={upload(`2025/10/${image}`)} alt={name} /></Link>
          ))}
        </div>
      </section>

      <section><h2>Why Solar Is My Passion Training?</h2><Cards items={why} /></section>
      <section className="navy"><h2>Who is this Training For?</h2><Cards items={audience} className="card" /></section>

      <section className="light">
        <div className="founder">
          <h2>Meet Our Founder</h2>
          <h3>Ajit Bahadur—A Leader in Solar Energy Awareness</h3>
          <p>Ajit Bahadur, founder of Solar Is My Passion, has over 20 years of experience in the solar industry. He has worked with SNA &amp; MNRE officers and top organizations like TATA BP Solar and Bosch Solar.</p>
          <p>To bridge the gap in solar education, he started Solar Is My Passion. His online solar training program covers 100+ solar topics, taught by industry experts.</p>
          <p>For his contributions, he has received a Letter of Appreciation from NISE/MNRE and SESI (Solar Energy Society of India).</p>
          <div className="followers">
            More Than <span>6 Lakhs Followers</span>
            {social.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}
          </div>
        </div>
      </section>

      <section className="navy"><h2>Solar Is My Passion Online Training Features</h2><Cards items={features} className="feature" /></section>

      <section className="light clips">
        <h2>Some Clips From OUR Training</h2>
        <div className="cols">
          <div className="experts"><h3>Learn from experts</h3><p>who bring real-world experience and deep knowledge to help you grow confidently in the solar field.</p></div>
          {clips.map(path => <img key={path} src={upload(path)} alt="Solar training session" loading="lazy" />)}
        </div>
      </section>
    </div>
  );
}