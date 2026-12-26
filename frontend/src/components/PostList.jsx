import { Link } from 'react-router-dom';
import { decode, upload } from '../lib/wp.js';

export default function PostList({ data, error }) {
  if (error) return <p>Could not load articles. Check that the backend is running.</p>;
  if (!data) return <p>Loading articles…</p>;
  return (
    <ul className="cards">
      {data.items.map(p => (
        <li key={p._id}>
          <Link to={`/${p.categories?.[0]?.slug || 'blog'}/${p.slug}/`}>
            {p.featuredImage && <img src={upload(p.featuredImage)} alt="" loading="lazy" />}
            <h3>{decode(p.title)}</h3>
          </Link>
          {p.publishedAt && <time>{new Date(p.publishedAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</time>}
        </li>
      ))}
    </ul>
  );
}
