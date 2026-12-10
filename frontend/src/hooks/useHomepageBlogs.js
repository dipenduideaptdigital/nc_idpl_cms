import { useEffect, useState } from 'react';
import { blogsApi } from '../api/blogs';

export default function useHomepageBlogs() {
  const [state, setState] = useState({ posts: [], loading: true, error: false });

  useEffect(() => {
    const controller = new AbortController();

    blogsApi.getPublicBlogs({
      page: 1,
      limit: 4,
      sortBy: 'publishedAt',
      sortOrder: 'desc',
    }, { signal: controller.signal }).then((response) => {
      if (controller.signal.aborted) return;
      if (!Array.isArray(response.data)) throw new Error('Invalid blog response');

      // The public API excludes drafts and future publications. Show its latest
      // four from oldest to newest, so each new publication enters on the right.
      setState({ posts: response.data.slice(0, 4).reverse(), loading: false, error: false });
    }).catch(() => {
      if (!controller.signal.aborted) {
        setState({ posts: [], loading: false, error: true });
      }
    });

    return () => controller.abort();
  }, []);

  return state;
}
