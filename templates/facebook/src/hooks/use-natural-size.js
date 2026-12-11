import { useEffect, useState } from 'react';

/** The natural size of a picture ({ w, h }), or null until it loads or when it fails (then `failed` is true). */
export default function useNaturalSize(src) {
  const [state, setState] = useState({ src: '', w: 0, h: 0, failed: false });
  useEffect(() => {
    let alive = true;
    const image = new Image();
    image.onload = () => {
      if (alive) {
        setState({
          src, w: image.naturalWidth || 1, h: image.naturalHeight || 1, failed: false,
        });
      }
    };
    image.onerror = () => {
      if (alive) {
        setState({
          src, w: 0, h: 0, failed: true,
        });
      }
    };
    image.src = src;
    return () => {
      alive = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);
  if (state.src !== src) {
    return { size: null, failed: false };
  }
  return { size: state.failed ? null : { w: state.w, h: state.h }, failed: state.failed };
}
