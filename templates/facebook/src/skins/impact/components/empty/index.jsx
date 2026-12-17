import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import Icon from '../../../../components/icons';

/** No posts: the big network tile (24x24, border 1.0, hard shadow) and "No posts at the moment" in a white block on the plate. */
function Empty({ enter }) {
  const { t } = useTranslation();
  const { stage, settings } = useView();
  const bar = stage.set === 'h' || stage.set === 'v';
  const cls = enter ? 'fade-in d1' : '';
  if (bar) {
    return (
      <div className={`empty ${stage.set} ${cls}`} style={{ color: settings.plateIsUnreadable ? '#141414' : settings.onPlate }}>
        <div className="empty-text bar">{t('No posts at the moment')}</div>
      </div>
    );
  }
  const d = Math.min(24, stage.h * 0.3);
  return (
    <div className={`empty ${stage.set}`}>
      <div className={`empty-tile ${cls}`} style={{ width: `${d}rem`, height: `${d}rem` }}>
        <Icon name="facebook" color="#141414" size={d * 0.58} />
      </div>
      <div className={`empty-block ${cls}`}>
        <div className="empty-text">{t('No posts at the moment')}</div>
      </div>
    </div>
  );
}

export default Empty;
