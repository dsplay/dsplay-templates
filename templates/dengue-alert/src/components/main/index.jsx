import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia } from '@dsplay/react-template-utils';
import Board from '../board';
import Empty from '../empty';
import useWindowSize from '../../lib/use-window-size';
import { barMs } from '../../lib/model';
import viewOf from '../../lib/view';

/** Shows the reading in `media.result`. With nothing usable, one centered message. */
function Main() {
  const { result, duration } = useMedia();
  const { t, i18n } = useTranslation();
  const view = useMemo(() => viewOf(result, t, i18n.language), [result, t, i18n.language]);
  const { w, h } = useWindowSize();

  if (!view) return <Empty />;
  return <Board view={view} time={barMs(duration)} width={w} height={h} />;
}

export default Main;
