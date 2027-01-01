import { useEffect, useState } from 'react';

/** The width over height of the image at `url`, 0 until it is loaded (and for one that cannot be). */
export default function useImageRatio(url) {
  const [loaded, setLoaded] = useState({ url: null, ratio: 0 });
  useEffect(() => {
    const image = new Image();
    image.onload = () => setLoaded({ url, ratio: image.naturalWidth / image.naturalHeight || 1 });
    image.src = url;
    return () => {
      image.onload = null;
    };
  }, [url]);
  return loaded.url === url ? loaded.ratio : 0;
}
