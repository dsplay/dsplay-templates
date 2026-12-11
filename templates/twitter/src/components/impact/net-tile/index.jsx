import { useTranslation } from 'react-i18next';
import { box } from '../../../util/impact/layout';
import { INK } from '../../../util/impact/palette';
import { XMark } from '../../icon';
import './style.sass';

/** The network tile: a white square with an ink border and the X mark in ink (no shadow). `rect` is [x, y, d, d] in rem. */
function NetTile({ rect, big }) {
  const { t } = useTranslation();
  return (
    <div className={`net-tile${big ? ' big' : ''}`} style={box(rect)}>
      <XMark color={INK} label={t('X')} />
    </div>
  );
}

export default NetTile;
