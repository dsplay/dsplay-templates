import { useEffect, useRef, useState } from 'react';

export const FADE_MS = 800;

/**
 * Keeps the post that is leaving on screen while the new one fades in (crossfade of 800 ms, opacity only).
 * `key` identifies the post: the layers change only when it changes.
 * @returns {{ key: string, item: any, leaving: boolean, first: boolean }[]} layers, oldest first
 */
export default function useCrossfade(key, item, enabled) {
  const [layers, setLayers] = useState([{ key, item, leaving: false, first: true }]);
  const last = useRef(key);
  const latest = useRef(item);
  const timer = useRef(null);

  useEffect(() => {
    latest.current = item;
  });

  useEffect(() => {
    if (last.current === key) {
      return;
    }
    last.current = key;
    clearTimeout(timer.current);
    if (!enabled) {
      setLayers([{ key, item: latest.current, leaving: false, first: false }]);
      return;
    }
    setLayers((prev) => [
      ...prev.filter((layer) => !layer.leaving).map((layer) => ({ ...layer, leaving: true })),
      { key, item: latest.current, leaving: false, first: false },
    ]);
    timer.current = setTimeout(() => setLayers((prev) => prev.filter((layer) => !layer.leaving)), FADE_MS + 50);
  }, [key, enabled]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return layers;
}
