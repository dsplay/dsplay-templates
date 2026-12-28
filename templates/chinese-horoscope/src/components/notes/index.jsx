import { useTranslation } from 'react-i18next';
import { DISCLAIMER } from '@horoscope/lib/labels';
import { BIRTH_NOTE, SHORT_BIRTH_NOTE } from '../../lib/labels';

/** The two notices every screen carries: January and February births may belong to the previous animal; written by AI for entertainment. */
function Notes({ className, short = false }) {
  const { t } = useTranslation();
  return (
    <p className={className}>
      <span>{t(short ? SHORT_BIRTH_NOTE : BIRTH_NOTE)}</span>
      {' '}
      <span>{t(DISCLAIMER)}</span>
    </p>
  );
}

export default Notes;
