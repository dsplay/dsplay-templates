import { useEffect, useState } from 'react';

const TIMEOUT = 8000;

/**
 * Preloads `urls` one by one. Returns { ok: urls that loaded, pending: some are still loading }.
 * A picture that fails (error or 8 s) is dropped: the post is then drawn without it (spec base, section 6).
 */
export default function useImages(urls) {
  const key = urls.join('\n');
  const [state, setState] = useState({ key: '', done: {} });

  useEffect(() => {
    if (!key) {
      return undefined;
    }
    let alive = true;
    const timers = [];
    const loaders = [];
    key.split('\n').forEach((src) => {
      const image = new Image();
      loaders.push(image);
      const finish = (ok) => {
        if (alive) {
          setState((prev) => ({ key, done: { ...(prev.key === key ? prev.done : {}), [src]: ok } }));
        }
      };
      timers.push(setTimeout(() => {
        image.onload = null;
        image.onerror = null;
        finish(false);
      }, TIMEOUT));
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.src = src;
    });
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      loaders.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [key]);

  if (!key) {
    return { ok: [], pending: false };
  }
  const done = state.key === key ? state.done : {};
  const list = key.split('\n');
  return { ok: list.filter((src) => done[src] === true), pending: list.some((src) => done[src] === undefined) };
}
