import { useMemo } from 'react';
import { useConfig, useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useNow from '../../lib/use-now';
import useWindowSize from '../../lib/use-window-size';
import { barMs, lngOf, readSun } from '../../lib/model';

/** Today's sunrise and sunset (`media.result`). An answer with no day shows one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const { locale } = useConfig();
  const sun = useMemo(() => readSun(result), [result]);
  const { w, h } = useWindowSize();
  const now = useNow();

  if (!sun) return <Empty />;
  return <Board sun={sun} now={now} lng={lngOf(locale)} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
