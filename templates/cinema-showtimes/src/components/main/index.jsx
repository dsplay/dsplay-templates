import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia, useScreenInfo } from '@dsplay/react-template-utils';
import Empty from '../empty';
import Film from '../film';
import {
  dayAndMonth, pageOf, perPageOf, readCinema, weekdayOf,
} from '../../lib/model';
import './style.sass';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * One page of the cinema's films: the answer is `media.result` (`cinema-showtimes/1`), the page is `iteration % pages` so every play of the media turns it. A faint,
 * blurred poster of the page's first film fills the background.
 */
function Main() {
  const { t } = useTranslation();
  const { result, iteration } = useMedia();
  const { screenFormat } = useScreenInfo();
  const cinema = useMemo(() => readCinema(result), [result]);
  const page = pageOf(cinema.films, iteration, perPageOf(screenFormat));

  if (page.films.length === 0) return <Empty theaterName={cinema.theaterName} />;

  const backdrop = page.films[0].banner || page.films[0].poster;
  const when = cinema.isToday ? t('Today') : t(WEEKDAYS[weekdayOf(cinema.day)]);

  return (
    <div className="main">
      {backdrop && <div className="main-backdrop" style={{ backgroundImage: `url("${backdrop}")` }} />}
      <header className="main-header">
        <div className="main-theater">
          <span className="main-theater-name">{cinema.theaterName}</span>
          {cinema.cityName && <span className="main-city">{cinema.cityName}</span>}
        </div>
        <div className="main-when">
          {`${when} · ${dayAndMonth(cinema.day)}`}
          {page.pages > 1 && <span className="main-page">{`${page.index + 1}/${page.pages}`}</span>}
        </div>
      </header>
      <div className="main-films">
        {page.films.map((film) => <Film key={film.id} film={film} />)}
      </div>
    </div>
  );
}

export default Main;
