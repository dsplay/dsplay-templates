import { useTranslation } from 'react-i18next';
import { box } from '../../../util/impact/layout';
import { INK } from '../../../util/impact/palette';
import { Heart, Repost } from '../../icon';
import './style.sass';

/** A metric: the icon in ink and the number in Oswald 700. kind: 'likes' | 'shares'. */
function Metric({
  rect, kind, label, iconSize, numSize,
}) {
  const { t } = useTranslation();
  const Icon = kind === 'likes' ? Heart : Repost;
  return (
    <div className="metric" style={{ ...box(rect), fontSize: `${numSize}rem` }} title={kind === 'likes' ? t('Likes') : t('Reposts')}>
      <span className="metric-icon" style={{ width: `${iconSize}rem`, height: `${iconSize}rem` }}><Icon color={INK} /></span>
      <span className="metric-number">{label}</span>
    </div>
  );
}

export default Metric;
