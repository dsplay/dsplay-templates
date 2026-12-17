import { useMemo, useState } from 'react';
import { mediaOf } from '../util/post';

const MAX_PHOTOS = 5;

/**
 * The media of a post that can be shown: up to 5, minus the ones that failed (the layer of a post is remounted per post, so the failures start over) to load (an image that fails makes the post
 * "without media" when none is left). `fail(src)` is called by the <img onError>.
 */
export default function usePostMedia(post) {
  const all = useMemo(() => mediaOf(post).slice(0, MAX_PHOTOS), [post]);
  const [failed, setFailed] = useState({});
  const items = all.filter((item) => !failed[item.src]);
  const fail = (src) => setFailed((prev) => ({ ...prev, [src]: true }));
  return { items, fail };
}
