import { FittedText, QrCode } from '@dsplay/react-template-utils';
import { useTranslation } from 'react-i18next';
import { premiereLabel } from '../../lib/model';
import './style.sass';

const QR_OPTIONS = {
  width: 192,
  height: 192,
  colorDark: '#000000',
  colorLight: '#ffffff',
  quietZone: 8,
  quietZoneColor: '#ffffff',
};

/** One film on its own: the poster whole, the title as large as the room allows, the age rating, the length and the genres, the synopsis and the cast when the source has them, and the QR code that opens its page to buy a ticket. */
function Spotlight({ film }) {
  const { t, i18n } = useTranslation();

  return (
    <div className="spot-film">
      <div className="spot-poster" style={film.poster ? { backgroundImage: `url("${film.poster}")` } : undefined}>
        {film.rating && (
          <span className="spot-rating" style={film.ratingColor ? { backgroundColor: film.ratingColor } : undefined}>{film.rating}</span>
        )}
      </div>
      <div className="spot-info">
        <div className="spot-title"><FittedText as="div" text={film.title} max={1} min={0.4} lines={3} /></div>
        <div className="spot-meta">
          {film.premiere && <span className="spot-chip">{`${t('Premiere')} ${premiereLabel(film.premiere, i18n.language)}`}</span>}
          {film.durationMin > 0 && <span className="spot-chip">{`${film.durationMin} ${t('min')}`}</span>}
          {film.genres.slice(0, 3).map((genre) => <span key={genre} className="spot-chip">{genre}</span>)}
        </div>
        {film.synopsis && <p className="spot-synopsis">{film.synopsis}</p>}
        {film.cast.length > 0 && <p className="spot-cast"><span className="spot-cast-label">{t('Cast')}</span>{film.cast.join(', ')}</p>}
        {film.ticketUrl && (
          <div className="spot-tickets">
            <QrCode className="spot-qr" options={{ ...QR_OPTIONS, text: film.ticketUrl }} />
            <span className="spot-tickets-title">{t('Tickets')}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Spotlight;
