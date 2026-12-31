import { useEffect, useState } from 'react';

const minuteOf = (time) => Math.floor(time / 60000);

/**
 * The current time, new at each change of minute: a media can stay on screen for hours and the clock and the sun follow it. It is looked at every
 * second so the minute turns on time, and the screen is only drawn again when it does.
 */
export default function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow((last) => {
      const time = Date.now();
      return minuteOf(time) === minuteOf(last) ? last : time;
    }), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
