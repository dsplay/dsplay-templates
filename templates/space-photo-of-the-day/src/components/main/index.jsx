import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import { MODE } from '@style';
import Board from '../board';
import Empty from '../empty';
import useToday from '../../lib/use-today';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickDay, readDays } from '../../lib/model';

/** Shows the image of the screen's date (`media.result.days`). With none, one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const days = useMemo(() => readDays(result), [result]);
  const day = pickDay(days, useToday());
  const { w, h } = useWindowSize();

  if (!day) return <Empty />;
  // the key replays the entrance when the day turns
  return <Board key={day.date} day={day} mode={MODE} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
