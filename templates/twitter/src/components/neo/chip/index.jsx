import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import { Heart, Repost } from '../../icon';
import './style.sass';

/** A metric: an elevated chip with the icon in the accent color and the number in 700. kind: 'likes' | 'shares'. */
function Chip({ rect, kind, label }) {
  const { t } = useTranslation();
  const { theme, stage } = useView();
  const small = stage.set === 'sq' || stage.set === 'wide';
  const iconSize = small ? 3.8 : 4.4;
  const style = {
    ...box(rect),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'elevated1'),
    color: theme.text,
    fontSize: `${small ? (stage.set === 'wide' ? 3.4 : 3.6) : 4.0}rem`,
  };
  const Icon = kind === 'likes' ? Heart : Repost;
  return (
    <div className="chip" style={style} title={kind === 'likes' ? t('Likes') : t('Reposts')}>
      <span className="chip-icon" style={{ width: `${iconSize}rem`, height: `${iconSize}rem` }}>
        <Icon color={theme.accentText} />
      </span>
      <span className="chip-number">{label}</span>
    </div>
  );
}

export default Chip;
