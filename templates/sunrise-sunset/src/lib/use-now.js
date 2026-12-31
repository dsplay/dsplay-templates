import { useEffect, useState } from 'react';

/** The current time, read again twice a minute so the sun moves while the screen stays on. */
export default function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
