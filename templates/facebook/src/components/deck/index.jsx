import { useEffect, useState } from 'react';
import { useView } from '../../hooks/view-context';
import useInterval from '../../hooks/use-interval';
import './style.sass';

const FADE_MS = 800;

function Post({ post, user, enter }) {
  const { stage, skin } = useView();
  const { Scene, BarH, BarV } = skin;
  if (stage.set === 'h') {
    return <BarH post={post} user={user} enter={enter} />;
  }
  if (stage.set === 'v') {
    return <BarV post={post} user={user} enter={enter} />;
  }
  return <Scene post={post} user={user} enter={enter} />;
}

/**
 * The rotation: one post at a time, `pageDuration` ms each; the change is a crossfade of 800 ms by opacity on the layer
 * (the card and its shadows stay still). `animation_enabled=false`: a dry swap. Only the first post runs the entrance.
 */
function Deck({ user, posts, pageDuration }) {
  const { settings } = useView();
  const [state, setState] = useState({ cur: 0, prev: null, n: 0 });
  const count = posts.length;

  useInterval(() => {
    setState((s) => ({ cur: (s.cur + 1) % count, prev: settings.animationEnabled ? s.cur : null, n: s.n + 1 }));
  }, count > 1 ? pageDuration : 0);

  useEffect(() => {
    if (state.prev === null) {
      return undefined;
    }
    const id = setTimeout(() => setState((s) => ({ ...s, prev: null })), FADE_MS + 50);
    return () => clearTimeout(id);
  }, [state.n, state.prev]);

  const cur = state.cur % count;
  const prev = state.prev !== null ? state.prev % count : null;
  return (
    <div className="deck">
      {prev !== null && (
        <div className="layer out" key={state.n - 1}>
          <Post post={posts[prev]} user={user} enter={false} />
        </div>
      )}
      <div className={`layer${state.n > 0 && settings.animationEnabled ? ' in' : ''}`} key={state.n}>
        <Post post={posts[cur]} user={user} enter={state.n === 0 && settings.animationEnabled} />
      </div>
    </div>
  );
}

export default Deck;
