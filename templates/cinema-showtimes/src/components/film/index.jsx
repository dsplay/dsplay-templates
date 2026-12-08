import { FittedText, QrCode } from '@dsplay/react-template-utils';
import { useTranslation } from 'react-i18next';
import { premiereLabel } from '../../lib/model';
import './style.sass';

const QR_OPTIONS = {
  width: 128,
  height: 128,
  colorDark: '#000000',
  colorLight: '#ffffff',
  quietZone: 6,
  quietZoneColor: '#ffffff',
};

/** One film: its poster with the age rating, its title with the length and the genres, and, beside them, the QR code that opens its page to buy a ticket. */
function Film({ film }) {
  const { t, i18n } = useTranslation();
  const meta = [premiereLabel(film.premiere, i18n.language) && `${t('Premiere')} ${premiereLabel(film.premiere, i18n.language)}`, film.durationMin ? `${film.durationMin} ${t('min')}` : '', film.genres.slice(0, 2).join(' · ')].filter(Boolean).join(' · ');

  return (
    <div className="film">
      <div className="film-poster" style={film.poster ? { backgroundImage: `url("${film.poster}")` } : undefined}>
        {film.rating && (
          <span className="film-rating" style={film.ratingColor ? { backgroundColor: film.ratingColor } : undefined}>{film.rating}</span>
        )}
      </div>
      <div className="film-body">
        <div className="film-text">
          <div className="film-title"><FittedText as="div" text={film.title} max={1} min={0.5} lines={2} /></div>
          {meta && <div className="film-meta">{meta}</div>}
        </div>
        {film.ticketUrl && (
          <div className="film-tickets">
            <QrCode className="film-qr" options={{ ...QR_OPTIONS, text: film.ticketUrl }} />
            <span>{t('Tickets')}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Film;
