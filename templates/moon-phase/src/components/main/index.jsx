import { useMemo } from 'react';
import { useConfig, useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs, lngOf, readMoon } from '../../lib/model';

/** Today's moon (`media.result`). An answer with no moon shows one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const { locale } = useConfig();
  const moon = useMemo(() => readMoon(result), [result]);
  const { w, h } = useWindowSize();

  if (!moon) return <Empty />;
  return <Board moon={moon} lng={lngOf(locale)} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
