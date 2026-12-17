import { useEffect, useState } from 'react';

/** The url once the image loaded; '' while loading, when empty or when it failed (the caller falls back to a flat color). */
export default function useImageOk(url) {
  const [state, setState] = useState({ url: '', ok: '' });
  useEffect(() => {
    if (!url) {
      return undefined;
    }
    let alive = true;
    const image = new Image();
    image.onload = () => {
      if (alive) {
        setState({ url, ok: url });
      }
    };
    image.onerror = () => {
      if (alive) {
        setState({ url, ok: '' });
      }
    };
    image.src = url;
    return () => {
      alive = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [url]);
  return url && state.url === url ? state.ok : '';
}
