import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs, pickFact, readFacts } from '../../lib/model';
import THEMES from '../../lib/themes';

/**
 * Picks the fact of this play from the answer (`media.result`): `facts[iteration % n]`. An answer with no usable fact shows one centered message.
 */
function Main() {
  const { result, iteration, duration } = useMedia();
  const facts = useMemo(() => readFacts(result), [result]);
  const fact = pickFact(facts, iteration);
  const { w, h } = useWindowSize();

  if (!fact) return <Empty />;
  return <Board fact={fact} theme={THEMES[result.theme]} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
