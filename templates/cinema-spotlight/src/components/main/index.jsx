import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia, useScreenInfo } from '@dsplay/react-template-utils';
import Empty from '../empty';
import Spotlight from '../spotlight';
import { ASSEMBLY_MS, layoutOf, planSpotlight, readCinema } from '../../lib/model';
import './style.sass';

/** A brand's logo (a white mark) on the plate color the source gives it. */
function Brand({ brand, className }) {
  return (
    <div className={`brand ${className}`} style={{ backgroundColor: brand.color }}>
      {brand.logo ? <img className="brand-logo" src={brand.logo} alt={brand.name} /> : <span className="brand-name">{brand.name}</span>}
    </div>
  );
}

/**
 * The films now playing, one at a time (`cinema-showtimes/2`, the same answer as the grid template). Every play shows the most important films, one page each, the media's duration split evenly
 * (`planSpotlight`). The banner of the film on screen fills the background, blurred and slowly moving.
 */
function Main() {
  const { t } = useTranslation();
  const { result, duration } = useMedia();
  const { w, h } = useScreenInfo();
  const layout = layoutOf(w, h);
  const cinema = useMemo(() => readCinema(result), [result]);
  const { films, slotMs } = useMemo(() => planSpotlight(cinema.films, duration), [cinema.films, duration]);
  const [index, setIndex] = useState(0);

  // the first film leaves once the screen has assembled and it has had its slot, each next one after its own: the last ends with the media
  useEffect(() => {
    if (films.length < 2) return undefined;
    let shown = 0;
    let timer;
    const next = () => {
      shown += 1;
      setIndex(shown);
      if (shown < films.length - 1) timer = setTimeout(next, slotMs);
    };
    timer = setTimeout(next, ASSEMBLY_MS + slotMs);
    return () => clearTimeout(timer);
  }, [films.length, slotMs]);

  if (films.length === 0) return <Empty cityName={cinema.cityName} />;

  const film = films[Math.min(index, films.length - 1)];
  const backdrop = film.banner || film.poster;

  return (
    <div className={`main main-${layout}`}>
      {backdrop && <div className="main-backdrop" key={`backdrop-${film.id}`} style={{ backgroundImage: `url("${backdrop}")` }} />}
      <header className="main-header">
        {cinema.chain && <Brand brand={cinema.chain} className="main-chain" />}
        <div className="main-title">
          <span className="main-now">{t(cinema.comingSoon ? 'Coming soon' : 'Now playing')}</span>
          {cinema.cityName && <span className="main-city">{cinema.cityName}</span>}
        </div>
        {films.length > 1 && <span className="main-page">{`${Math.min(index, films.length - 1) + 1}/${films.length}`}</span>}
        {cinema.ticketSite && (
          <div className="main-seller">
            <span className="main-seller-label">{t('Tickets at')}</span>
            <Brand brand={cinema.ticketSite} className="main-seller-logo" />
          </div>
        )}
      </header>
      <div className="main-films" key={film.id}>
        <Spotlight film={film} />
      </div>
    </div>
  );
}

export default Main;
