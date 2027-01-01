import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia } from '@dsplay/react-template-utils';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs } from '../../lib/model';
import viewOf, { alertCount } from '../../lib/view';

/** Shows the alerts in `media.result`, one after the other while there is more than one. */
function Main() {
  const { result, duration } = useMedia();
  const { t, i18n } = useTranslation();
  const time = barMs(duration);
  const count = alertCount(result);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (count < 2) return undefined;
    const timer = window.setInterval(() => setTurn((n) => n + 1), Math.max(5000, time / count));
    return () => window.clearInterval(timer);
  }, [count, time]);
  const index = count ? turn % count : 0;
  const view = useMemo(() => viewOf(result, t, i18n.language, index), [result, t, i18n.language, index]);
  const { w, h } = useWindowSize();

  if (!view) return <Empty />;
  // the key replays the entrance for each alert
  return <Board key={index} view={view} time={time} width={w} height={h} />;
}

export default Main;
