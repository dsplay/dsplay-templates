import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useToday from '../../lib/use-today';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickDay, readDays } from '../../lib/model';
import LANGUAGES from '../../lib/languages';

/** Shows the word of the screen's own date (`media.result.days`). An answer with no usable word shows one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const days = useMemo(() => readDays(result), [result]);
  const day = pickDay(days, useToday());
  const { w, h } = useWindowSize();

  if (!day) return <Empty />;
  // the key replays the entrance when the day turns
  return <Board key={day.date} day={day} language={LANGUAGES[result.wordLang]} wordLang={result.wordLang} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
