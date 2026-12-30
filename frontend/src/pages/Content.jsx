import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { decode } from '../lib/wp.js';
import { AdSlot } from '../components/AdSlot.jsx';
import useFetch from '../lib/useFetch.js';

DOMPurify.addHook('uponSanitizeElement', (node, data) => {
  if (data.tagName === 'iframe' &&
      !/^https:\/\/www\.youtube(-nocookie)?\.com\/embed\//.test(node.getAttribute('src') || ''))
    node.remove();
});

export default function Content() {
  // The last part of a WordPress URL is the slug
  const slug = useLocation().pathname.split('/').filter(Boolean).at(-1);
  const { data, error } = useFetch(`/api/content/${slug}`);

  useEffect(() => {
    document.title = decode(data?.title) || 'Solar Is My Passion';
  }, [data]);

  if (error) return <p>This page could not be loaded.</p>;
  if (!data) return <p>Loading…</p>;
  return (
    <article>
      <h1>{decode(data.title)}</h1>
      <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data.html || '') }} />
      {data.type === 'post' && <AdSlot placement="blog" />}
    </article>
  );
}
