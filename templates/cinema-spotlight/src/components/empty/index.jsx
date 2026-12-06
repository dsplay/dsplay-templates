import { useTranslation } from 'react-i18next';
import './style.sass';

/** The answer has no film: one centered message instead of an empty page. */
function Empty({ cityName }) {
  const { t } = useTranslation();
  return (
    <div className="empty">
      <div className="empty-title">{cityName || t('Cinema')}</div>
      <div className="empty-text">{t('No films showing')}</div>
    </div>
  );
}

export default Empty;
