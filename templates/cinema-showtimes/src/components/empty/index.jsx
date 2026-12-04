import { useTranslation } from 'react-i18next';
import './style.sass';

/** The answer has no film with a session: one centered message instead of an empty page. */
function Empty({ theaterName }) {
  const { t } = useTranslation();
  return (
    <div className="empty">
      <div className="empty-title">{theaterName || t('Cinema')}</div>
      <div className="empty-text">{t('No sessions left today')}</div>
    </div>
  );
}

export default Empty;
