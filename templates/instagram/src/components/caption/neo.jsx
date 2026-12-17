import { useLayoutEffect, useMemo, useRef, useState, useEffect } from 'react';
import { useView } from '../../hooks/view-context';
import {
  shortLink, tokenize, trailingHashtags, withoutTrailing,
} from '../../util/post';
import { LINE_HEIGHT } from '../../util/layout-neo';
import './neo.sass';

const round1 = (n) => Math.round(n * 10) / 10;

/** Bumps when the web fonts finish loading: a caption measured with the fallback font must be measured again. */
function useFontsTick() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setTick((n) => n + 1));
    }
  }, []);
  return tick;
}

export function Tokens({ tokens }) {
  const { theme } = useView();
  const mark = theme.accentOk
    ? { color: theme.primary, fontWeight: 700 }
    : { color: theme.text, fontWeight: 700, textDecoration: 'underline' };
  return tokens.map((token, i) => {
    const key = `${i}-${token.type}`;
    if (token.type === 'phone') {
      return <span key={key} style={mark}>{token.value}</span>;
    }
    if (token.type === 'hashtag' || token.type === 'mention') {
      return <span key={key} className="tok" style={mark}>{token.value}</span>;
    }
    if (token.type === 'link') {
      return <span key={key} className="tok link" style={{ color: theme.accentText, textDecoration: 'underline' }}>{shortLink(token.value)}</span>;
    }
    return <span key={key}>{token.value}</span>;
  });
}

/**
 * The post text, fitted to a box of `height` rem: the largest size from `max` to `min` (rem, 0.1 steps) that shows it all;
 * at the floor, closing hashtags are dropped one by one (never cut in half); what still does not fit is cut with an
 * ellipsis (-webkit-line-clamp). `align` 'center' centers the text in the box (text-only posts).
 */
function Caption({
  text, height, max, min, align = 'top',
}) {
  const { theme } = useView();
  const ref = useRef(null);
  const tick = useFontsTick();
  const tokens = useMemo(() => tokenize(text), [text]);
  const trailing = trailingHashtags(tokens);
  const key = `${text}|${height}|${max}|${min}|${tick}`;
  const [fit, setFit] = useState({ key, size: max, drop: 0, done: false });
  if (fit.key !== key) {
    setFit({ key, size: max, drop: 0, done: false });
  }

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || fit.done || fit.key !== key) {
      return;
    }
    el.style.webkitLineClamp = 'none';
    for (let size = max; size >= min - 0.001; size = round1(size - 0.1)) {
      el.style.fontSize = `${size}rem`;
      if (el.scrollHeight <= el.clientHeight + 1) {
        setFit({
          key, size, drop: fit.drop, done: true,
        });
        return;
      }
    }
    if (fit.drop < trailing) {
      setFit({
        key, size: max, drop: fit.drop + 1, done: false,
      });
    } else {
      setFit({
        key, size: min, drop: fit.drop, done: true,
      });
    }
  }, [fit, key, max, min, trailing]);

  const shown = withoutTrailing(tokens, fit.drop);
  const lines = Math.max(1, Math.floor(height / (fit.size * LINE_HEIGHT)));
  const style = {
    color: theme.text,
    fontSize: `${fit.size}rem`,
    maxHeight: fit.done ? `${lines * fit.size * LINE_HEIGHT}rem` : `${height}rem`,
  };
  if (fit.done) {
    style.WebkitLineClamp = lines;
  }
  return (
    <div className={`caption-box ${align}`}>
      <div ref={ref} className={`caption${fit.done ? ' clamped' : ''}`} style={style}>
        <Tokens tokens={shown} />
      </div>
    </div>
  );
}

export default Caption;
