import { useEffect, useState } from 'react';

const read = () => ({ w: window.innerWidth || 1280, h: window.innerHeight || 720 });

export default function useWindowSize() {
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}
