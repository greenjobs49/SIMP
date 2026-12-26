import { useSearchParams } from 'react-router-dom';
import PostList from '../components/PostList.jsx';
import useFetch from '../lib/useFetch.js';

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get('page')) || 1;
  const posts = useFetch(`/api/content?limit=12&page=${page}`);
  return (
    <>
      <h1>Blog</h1>
      <PostList {...posts} />
      {page > 1 && <button onClick={() => setParams({ page: page - 1 })}>Newer</button>}
      {posts.data && page < posts.data.pages && <button onClick={() => setParams({ page: page + 1 })}>Older</button>}
    </>
  );
}
