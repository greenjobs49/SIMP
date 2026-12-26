import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [state, setState] = useState({ url, data: null, error: false });
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => setState({ url, data, error: false }))
      .catch(e => e?.name !== 'AbortError' && setState({ url, data: null, error: true }));
    return () => controller.abort();
  }, [url]);
  // Never show the previous page's data while the next one loads
  return state.url === url ? state : { data: null, error: false };
}
