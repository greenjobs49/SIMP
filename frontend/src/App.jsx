import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Blog from './pages/Blog.jsx';
import Content from './pages/Content.jsx';
import Admin from './pages/Admin.jsx';
import { upload } from './lib/wp.js';

export default function App() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <header className="bar">
        <Link to="/" className="logo"><img src={upload('2023/04/cropped-solarismypassion.png')} alt="Solar Is My Passion" /></Link>
        <button className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
        <nav className={open ? 'open' : ''}>
          <Link to="/blog/">Blogs</Link>
          <Link to="/solar-training/">Solar Training</Link>
          <Link to="/awards/">SIMP Awards</Link>
          <a href="http://jobs.solarismypassion.com">Jobs</a>
          <a href="https://www.ecohouseindia.com/">Marketplace</a>
          <Link to="/contact-us/" className="button">Contact us</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<div className="wrap"><Blog /></div>} />
          <Route path="/admin" element={<div className="wrap"><Admin /></div>} />
          <Route path="*" element={<div className="wrap"><Content /></div>} />
        </Routes>
      </main>
      <footer>
        <p><strong>Solar Is My Passion</strong><br />Solar information, training and connections in one place.</p>
        <p>
          <a href="https://www.youtube.com/@Solarismypassion">YouTube</a>
          <a href="https://www.linkedin.com/company/solarisourpassion/">LinkedIn</a>
          <a href="https://www.instagram.com/solarismypassion/">Instagram</a>
          <a href="https://www.facebook.com/solarisourpassion">Facebook</a>
        </p>
      </footer>
    </>
  );
}
