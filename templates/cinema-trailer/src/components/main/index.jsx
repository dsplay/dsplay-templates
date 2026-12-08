import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { QrCode, useMedia, useScreenInfo } from '@dsplay/react-template-utils';
import Empty from '../empty';
import Spotlight from '../spotlight';
import Trailer from '../trailer';
import { layoutOf, pickFilm, premiereLabel, readCinema, FALLBACK_MS } from '../../lib/model';
import './style.sass';

const QR_OPTIONS = {
  width: 192,
  height: 192,
  colorDark: '#000000',
  colorLight: '#ffffff',
  quietZone: 8,
  quietZoneColor: '#ffffff',
};

/** Ends this media now: the media's duration is only the upper limit, the trailer's own length is what it takes. */
const complete = () => {
  if (window.DSPLAY && typeof window.DSPLAY.complete === 'function') window.DSPLAY.complete();
};

/** The film's poster page, shown for a short while and then the media ends: what plays when the film has no trailer or the trailer cannot play. */
function PosterPage({ film, cinema, layout }) {
  const { t } = useTranslation();
  useEffect(() => {
    const timer = setTimeout(complete, FALLBACK_MS);
    return () => clearTimeout(timer);
  }, []);
  const backdrop = film.banner || film.poster;
  return (
    <div className={`main main-${layout}`}>
      {backdrop && <div className="main-backdrop" style={{ backgroundImage: `url("${backdrop}")` }} />}
      <header className="main-header">
        <div className="main-title">
          <span className="main-now">{t(cinema.comingSoon ? 'Coming soon' : 'Now playing')}</span>
          {cinema.cityName && <span className="main-city">{cinema.cityName}</span>}
        </div>
      </header>
      <div className="main-films">
        <Spotlight film={film} />
      </div>
    </div>
  );
}

/** The trailer filling the region, with the film's name, rating, length and the QR code to its tickets on a gradient at the bottom. */
function VideoPage({ film, cinema, layout, onFailed }) {
  const { t, i18n } = useTranslation();
  const [playing, setPlaying] = useState(false);

  // A trailer that is still loading is waited for, however long it takes; the poster page takes over only when the player reports an error or the browser says it is offline.
  useEffect(() => {
    if (playing) return undefined;
    if (navigator.onLine === false) onFailed();
    window.addEventListener('offline', onFailed);
    return () => window.removeEventListener('offline', onFailed);
  }, [playing, onFailed]);

  const onState = useCallback((state) => {
    if (state === 'playing') setPlaying(true);
  }, []);

  const backdrop = film.banner || film.poster;
  return (
    <div className={`video-main video-main-${layout}`} style={backdrop ? { backgroundImage: `url("${backdrop}")` } : undefined}>
      <Trailer videoId={film.trailer.id} onState={onState} onEnded={complete} onError={onFailed} />
      <div className="video-lower">
        <div className="video-info">
          <div className="video-kicker">{[t('Trailer'), cinema.cityName].filter(Boolean).join(' · ')}</div>
          <div className="video-title">{film.title}</div>
          <div className="video-meta">
            {film.rating && <span className="video-rating" style={film.ratingColor ? { backgroundColor: film.ratingColor } : undefined}>{film.rating}</span>}
            {film.premiere && <span className="video-chip">{`${t('Premiere')} ${premiereLabel(film.premiere, i18n.language)}`}</span>}
            {film.durationMin > 0 && <span className="video-chip">{`${film.durationMin} ${t('min')}`}</span>}
            {film.genres.slice(0, 2).map((genre) => <span key={genre} className="video-chip">{genre}</span>)}
          </div>
        </div>
        {film.ticketUrl && (
          <div className="video-tickets">
            <QrCode className="video-qr" options={{ ...QR_OPTIONS, text: film.ticketUrl }} />
            <span className="video-tickets-title">{t('Tickets')}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * The trailer of one film now playing (`cinema-showtimes/2`, the same answer as the other cinema templates, each film with its YouTube trailer when the source has one). Every play shows the next
 * film that has a trailer (`media.iteration`) and ends when the video does, through `DSPLAY.complete()`; the media's duration is only the longest it may take. A film with no trailer, or a
 * trailer that cannot play, becomes its poster page for a few seconds.
 */
function Main() {
  const { result, iteration } = useMedia();
  const { w, h } = useScreenInfo();
  const layout = layoutOf(w, h);
  const cinema = useMemo(() => readCinema(result), [result]);
  const film = useMemo(() => pickFilm(cinema.films, iteration), [cinema.films, iteration]);
  const [failed, setFailed] = useState(false);
  const onFailed = useCallback(() => setFailed(true), []);

  useEffect(() => {
    if (cinema.films.length > 0) return undefined;
    const timer = setTimeout(complete, FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [cinema.films.length]);

  if (!film) return <Empty cityName={cinema.cityName} />;
  if (!film.trailer || failed) return <PosterPage film={film} cinema={cinema} layout={layout} />;
  return <VideoPage film={film} cinema={cinema} layout={layout} onFailed={onFailed} />;
}

export default Main;
