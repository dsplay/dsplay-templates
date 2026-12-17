import { useEffect, useState } from 'react';
import { useView } from '../../hooks/view-context';
import './neo.sass';
import './impact.sass';

const FADE = 800;

/**
 * One post at a time. Posts advance every `pageDuration` ms until the last one (the media is replaced by the player afterwards).
 * The change is a crossfade of 800 ms by opacity on the wrapper of the content: the previous layer keeps its own state while it fades out.
 * `render(post)` draws one post; `empty` is drawn when there are no posts.
 */
function Rotator({
  posts, pageDuration, render, empty,
}) {
  const { settings } = useView();
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const count = posts.length;

  useEffect(() => {
    if (index >= count - 1) {
      return undefined;
    }
    const timer = setTimeout(() => {
      if (settings.animationEnabled) {
        setLeaving({ idx: index, post: posts[index] });
      }
      setIndex(index + 1);
    }, pageDuration);
    return () => clearTimeout(timer);
  }, [index, count, posts, pageDuration, settings.animationEnabled]);

  useEffect(() => {
    if (!leaving) {
      return undefined;
    }
    const timer = setTimeout(() => setLeaving(null), FADE);
    return () => clearTimeout(timer);
  }, [leaving]);

  if (!count) {
    return empty;
  }
  const current = posts[Math.min(index, count - 1)];
  const cls = (idx, role) => `layer ${role}${idx === 0 ? ' first' : ''}${settings.animationEnabled ? ' animated' : ''}`;
  return (
    <>
      {leaving && <div key={`p${leaving.idx}`} className={cls(leaving.idx, 'out')}>{render(leaving.post)}</div>}
      <div key={`p${Math.min(index, count - 1)}`} className={cls(index, 'in')}>{render(current)}</div>
    </>
  );
}

export default Rotator;
