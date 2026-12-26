import { Link } from 'react-router-dom';
import PostList from '../components/PostList.jsx';
import Subscribe from '../components/Subscribe.jsx';
import useFetch from '../lib/useFetch.js';
import { upload } from '../lib/wp.js';

const courses = [
  ['Solar Business Training', 'Start and run a solar installation business.', 'solar-installation-training'],
  ['MW Solar Training', 'Work on megawatt-scale solar projects.', 'mw-solar-training'],
  ['BESS Training', 'Design and deploy battery energy storage.', 'bess-training'],
  ['Practical Solar Training', 'Learn by working with real equipment.', 'practical-solar-training']
];
const guides = [
  ['PM Surya Ghar rooftop subsidy', '/solar-subsidy/solar-rooftop-system-subsidy-in-india/'],
  ['How much does solar installation cost?', '/solar-product-costing/how-much-does-solar-panel-installation-cost-in-india/'],
  ['Solar inverter prices', '/solar-product-costing/solar-inverter-price-in-india/'],
  ['Apply on the national rooftop portal', '/solar-subsidy/national-portal-for-rooftop-solar/']
];

export default function Home() {
  const posts = useFetch('/api/content?limit=6');
  return (
    <>
      <section className="hero">
        <h1>Build your future in solar</h1>
        <p>Training, jobs and practical guides for India’s solar professionals, businesses and homeowners.</p>
        <a className="button" href="#training">Explore training</a>
        <Link className="button ghost" to="/contact-us/">Get solar help</Link>
      </section>

      <section id="training" className="band">
        <h2>Choose your training</h2>
        <div className="grid">
          {courses.map(([name, text, slug]) => (
            <Link key={slug} to={`/${slug}/`} className="course">
              <h3>{name}</h3><p>{text}</p><span>View programme</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band tint">
        <h2>Planning to go solar?</h2>
        <ul className="guides">
          {guides.map(([name, to]) => <li key={to}><Link to={to}>{name}</Link></li>)}
        </ul>
      </section>

      <section className="band">
        <h2>Latest from the blog</h2>
        <PostList {...posts} />
        <Link className="button" to="/blog/">Read all articles</Link>
      </section>

      <section className="band tint founder">
        <img src={upload('2023/02/Ajit-Bahadur-2.png')} alt="Ajit Bahadur" />
        <div>
          <h2>Ajit Bahadur, founder</h2>
          <p>Ajit has spent 20 years in the solar energy sector and started Solar Is My Passion to share that knowledge.</p>
        </div>
      </section>

      <section className="band"><Subscribe /></section>
    </>
  );
}
