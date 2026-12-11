import { useEffect, useRef } from 'react';

/** Calls `callback` every `delay` ms; a null/0 delay pauses it. The latest callback is always the one called. */
export default function useInterval(callback, delay) {
  const saved = useRef(callback);
  useEffect(() => {
    saved.current = callback;
  });
  useEffect(() => {
    if (!delay) {
      return undefined;
    }
    const id = setInterval(() => saved.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
