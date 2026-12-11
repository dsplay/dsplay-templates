import { useEffect, useState } from 'react';
import { useMedia } from '@dsplay/react-template-utils';

/**
 * The user and the posts of the media (`media.result.data.{user,posts}`) and the post on screen now.
 * Time per post = duration / number of posts; the cycle runs once and stays on the last one (as the old template).
 */
export default function usePosts() {
  const media = useMedia() || {};
  const data = (media.result && media.result.data) || {};
  const user = data.user || null;
  const all = Array.isArray(data.posts) ? data.posts : [];
  const duration = Number(media.duration) || 30000;
  const count = Number(media.postCount) || Math.max(1, Math.floor(duration / 10000));
  const posts = all.slice(0, count);
  const pageDuration = Math.floor((duration - 500) / Math.max(1, posts.length));
  const [index, setIndex] = useState(0);
  const total = posts.length;

  useEffect(() => {
    if (index >= total - 1) {
      return undefined;
    }
    const timer = setTimeout(() => setIndex((i) => i + 1), pageDuration);
    return () => clearTimeout(timer);
  }, [index, total, pageDuration]);

  const post = total ? posts[Math.min(index, total - 1)] : null;
  const at = Math.min(index, Math.max(0, total - 1));
  return {
    user, post, nextPost: at < total - 1 ? posts[at + 1] : null, index: at, total,
  };
}
