import { useMemo } from 'react';
import { useConfig, useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs, lngOf, readIndicators } from '../../lib/model';

/** The indicators of the answer (`media.result`). An answer with none shows one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const { locale } = useConfig();
  const data = useMemo(() => readIndicators(result), [result]);
  const { w, h } = useWindowSize();

  if (!data) return <Empty />;
  return <Board indicators={data} lng={lngOf(locale)} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
