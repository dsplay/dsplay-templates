import { useEffect, useState } from 'react';
import { dateOf } from './model';

/** Today's date on the screen's clock; it changes at midnight while the template stays on screen. */
export default function useToday() {
  const [today, setToday] = useState(() => dateOf(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setToday(dateOf(new Date())), 30000);
    return () => window.clearInterval(timer);
  }, []);
  return today;
}
