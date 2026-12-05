import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia, useScreenInfo } from '@dsplay/react-template-utils';
import Empty from '../empty';
import Film from '../film';
import { maxPerPageOf, pageOf, readCinema } from '../../lib/model';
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
 * One page of the films now playing: the answer is `media.result` (`cinema-showtimes/2`), the page is `iteration % pages` so every play of the media turns it. The cinema chain's logo
 * sits at the left of the header and the ticket seller's at the right (when it is not the chain itself). A faint, blurred poster of the page's first film fills the background.
 */
function Main() {
  const { t } = useTranslation();
  const { result, iteration } = useMedia();
  const { screenFormat } = useScreenInfo();
  const cinema = useMemo(() => readCinema(result), [result]);
  const page = pageOf(cinema.films, iteration, maxPerPageOf(screenFormat));

  if (page.films.length === 0) return <Empty cityName={cinema.cityName} />;

  const backdrop = page.films[0].banner || page.films[0].poster;

  return (
    <div className="main">
      {backdrop && <div className="main-backdrop" style={{ backgroundImage: `url("${backdrop}")` }} />}
      <header className="main-header">
        {cinema.chain && <Brand brand={cinema.chain} className="main-chain" />}
        <div className="main-title">
          <span className="main-now">{t('Now playing')}</span>
          {cinema.cityName && <span className="main-city">{cinema.cityName}</span>}
        </div>
        {page.pages > 1 && <span className="main-page">{`${page.index + 1}/${page.pages}`}</span>}
        {cinema.ticketSite && (
          <div className="main-seller">
            <span className="main-seller-label">{t('Tickets at')}</span>
            <Brand brand={cinema.ticketSite} className="main-seller-logo" />
          </div>
        )}
      </header>
      <div className="main-films">
        {page.films.map((film) => <Film key={film.id} film={film} />)}
      </div>
    </div>
  );
}

export default Main;
