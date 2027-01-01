import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickRiddle, readRiddles } from '../../lib/model';

/** Shows the riddle of this play (`media.result.riddles`): the question, then the answer. With none usable, one centered message. */
function Main() {
  const { result, iteration, duration } = useMedia();
  const riddles = useMemo(() => readRiddles(result), [result]);
  const riddle = pickRiddle(riddles, iteration);
  const { w, h } = useWindowSize();

  if (!riddle) return <Empty />;
  return <Board key={riddle.id} riddle={riddle} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
