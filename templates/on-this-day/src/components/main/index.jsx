import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useToday from '../../lib/use-today';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickDay, readDays } from '../../lib/model';

/** Shows the facts of the screen's own date (`media.result.days`). With none for today, one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const days = useMemo(() => readDays(result), [result]);
  const day = pickDay(days, useToday(), result && result.sample);
  const { w, h } = useWindowSize();

  if (!day) return <Empty />;
  // the key replays the entrance when the day turns
  return <Board key={day.date} day={day} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
