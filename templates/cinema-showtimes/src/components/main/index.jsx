import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia, useScreenInfo } from '@dsplay/react-template-utils';
import Empty from '../empty';
import Film from '../film';
import { ASSEMBLY_MS, layoutOf, maxPerPageOf, pageOf, planPages, readCinema } from '../../lib/model';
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
 * The films now playing: the answer is `media.result` (`cinema-showtimes/2`). Every play shows all of them, page after page, the media's duration split evenly (`planPages`). The cinema chain's logo
 * sits at the left of the header and the ticket seller's at the right (when it is not the chain itself). A faint, blurred poster of the page's first film fills the background.
 */
function Main() {
  const { t } = useTranslation();
  const { result, duration } = useMedia();
  const { screenFormat, w, h } = useScreenInfo();
  const layout = layoutOf(w, h);
  const cinema = useMemo(() => readCinema(result), [result]);
  const perPage = maxPerPageOf(screenFormat, w, h);
  const { pages, slotMs } = useMemo(() => planPages(cinema.films.length, perPage, duration), [cinema.films.length, perPage, duration]);
  const [index, setIndex] = useState(0);
  const page = pageOf(cinema.films, index, pages);

  // the first page leaves once it has assembled and had its slot, each next one after its own: the last ends with the media
  useEffect(() => {
    if (pages < 2) return undefined;
    let shown = 0;
    let timer;
    const next = () => {
      shown += 1;
      setIndex(shown);
      if (shown < pages - 1) timer = setTimeout(next, slotMs);
    };
    timer = setTimeout(next, ASSEMBLY_MS + slotMs);
    return () => clearTimeout(timer);
  }, [pages, slotMs]);

  if (page.films.length === 0) return <Empty cityName={cinema.cityName} />;

  const backdrop = page.films[0].banner || page.films[0].poster;
  const seller = cinema.ticketSite && (
    <div className="main-seller">
      <span className="main-seller-label">{t('Tickets at')}</span>
      <Brand brand={cinema.ticketSite} className="main-seller-logo" />
    </div>
  );
  // a short page keeps the size of a full page's cards: the missing slots are invisible cards, half before the films and half after
  const emptySlots = Math.max(0, Math.floor(perPage) - page.films.length);
  const slotsBefore = Math.floor(emptySlots / 2);
  // in a bar the header is a line (or a column of one plate): the seller's logo closes it after the films instead of sitting inside it
  const sellerAfterFilms = layout === 'strip' || layout === 'tall';

  return (
    <div className={`main main-${layout}`}>
      {backdrop && <div className="main-backdrop" style={{ backgroundImage: `url("${backdrop}")` }} />}
      <header className="main-header">
        {cinema.chain && <Brand brand={cinema.chain} className="main-chain" />}
        <div className="main-title">
          <span className="main-now">{t(page.films.every((film) => film.comingSoon) ? 'Coming soon' : 'Now playing')}</span>
          {cinema.cityName && <span className="main-city">{cinema.cityName}</span>}
        </div>
        {page.pages > 1 && <span className="main-page">{`${page.index + 1}/${page.pages}`}</span>}
        {!sellerAfterFilms && seller}
      </header>
      <div className="main-films" key={page.index}>
        {Array.from({ length: slotsBefore }, (_, i) => <div key={`before-${i}`} className="film film-slot" />)}
        {page.films.map((film) => <Film key={film.id} film={film} />)}
        {Array.from({ length: emptySlots - slotsBefore }, (_, i) => <div key={`after-${i}`} className="film film-slot" />)}
      </div>
      {sellerAfterFilms && seller}
    </div>
  );
}

export default Main;
