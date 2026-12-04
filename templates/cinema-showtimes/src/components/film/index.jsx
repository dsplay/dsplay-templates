import { QrCode } from '@dsplay/react-template-utils';
import { useTranslation } from 'react-i18next';
import { visibleSessions } from '../../lib/model';
import './style.sass';

const MAX_SESSIONS = 6;

const QR_OPTIONS = {
  width: 128,
  height: 128,
  colorDark: '#000000',
  colorLight: '#ffffff',
  quietZone: 6,
  quietZoneColor: '#ffffff',
};

/** One film: its poster, its title, the age rating with the length and the genres, the sessions still to come and the QR code that opens its page to buy a ticket. */
function Film({ film }) {
  const { t } = useTranslation();
  const { shown, more } = visibleSessions(film.sessions, MAX_SESSIONS);
  const meta = [film.durationMin ? `${film.durationMin} ${t('min')}` : '', film.genres.slice(0, 2).join(' · ')].filter(Boolean).join(' · ');

  return (
    <div className="film">
      <div className="film-poster" style={film.poster ? { backgroundImage: `url("${film.poster}")` } : undefined}>
        {film.rating && (
          <span className="film-rating" style={film.ratingColor ? { backgroundColor: film.ratingColor } : undefined}>{film.rating}</span>
        )}
        {film.ticketUrl && (
          <div className="film-tickets">
            <QrCode className="film-qr" options={{ ...QR_OPTIONS, text: film.ticketUrl }} />
            <span>{t('Tickets')}</span>
          </div>
        )}
      </div>
      <div className="film-body">
        <div className="film-title">{film.title}</div>
        {meta && <div className="film-meta">{meta}</div>}
        <div className="film-sessions">
          {shown.map((session) => (
            <span className="session" key={`${session.time}-${session.tags.join()}`}>
              <b>{session.time}</b>
              {session.tags.length > 0 && <small>{session.tags.join(' · ')}</small>}
            </span>
          ))}
          {more > 0 && <span className="session session-more">{`+${more}`}</span>}
        </div>
      </div>
    </div>
  );
}

export default Film;
