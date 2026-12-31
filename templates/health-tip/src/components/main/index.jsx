import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickTip, readTips } from '../../lib/model';
import THEMES from '../../lib/themes';

/**
 * Picks the tip of this play from the answer (`media.result`): `tips[iteration % n]`. An answer with no usable tip shows one centered message.
 */
function Main() {
  const { result, iteration, duration } = useMedia();
  const tips = useMemo(() => readTips(result), [result]);
  const tip = pickTip(tips, iteration);
  const { w, h } = useWindowSize();

  if (!tip) return <Empty />;
  return <Board tip={tip} theme={THEMES[result.theme]} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
