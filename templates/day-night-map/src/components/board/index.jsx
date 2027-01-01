import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import {
  BOTTOM, TOP, boardOf, isStrip, oneLine, placeTags, stripOf,
} from '../../lib/layout';
import LAND from '../../lib/land';
import { isDaylight, nightPath } from '../../lib/sun';
import { MONTHS, WEEKDAYS, shortDate } from '../../lib/texts';
import { LOCAL_CITY, PLACES } from '../../lib/cities';
import './style.sass';

/** How long a group of cities stays on a strip that cannot show them all. */
export const TURN_MS = 6000;

/** A map narrower than this shows the dots without their names: the cards say them. */
const TAGS_FROM = 700;

const RAYS = 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1';

const box = (cell) => ({
  left: cell.x, top: cell.y, width: cell.w, height: cell.h,
});

function Sky({ daylight, size, color }) {
  if (daylight === null) return null;
  return (
    <svg className="sky" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {daylight ? (
        <>
          <circle cx="12" cy="12" r="4.5" />
          <path d={RAYS} />
        </>
      ) : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />}
    </svg>
  );
}

/** The land, the night on it, the sun overhead and a dot (with its time, where there is room) on each city. */
function WorldMap({
  rect, clocks, sun, nameOf, tags,
}) {
  const height = TOP - BOTTOM;
  const scale = rect.w / 360;
  const sunX = sun.longitude + 180;
  const sunY = TOP - sun.latitude;
  const night = nightPath(sun, TOP, BOTTOM);
  const dot = Math.max(5, rect.w * 0.006);
  const size = Math.max(10, Math.min(rect.w * 0.0125, 26));
  const dots = clocks.filter((clock) => PLACES[clock.city]).map((clock) => {
    const [latitude, longitude] = PLACES[clock.city];
    const text = `${nameOf(clock.city)} ${clock.time}${clock.suffix ? ` ${clock.suffix}` : ''}`;
    return {
      clock, text, x: (longitude + 180) * scale, y: (TOP - latitude) * scale, tagW: (text.length + 2) * size * 0.6, tagH: size * 1.8,
    };
  });
  const spots = tags && rect.w >= TAGS_FROM ? placeTags(dots, rect.w, rect.h, dot) : [];
  return (
    <div className="map enter" style={box(rect)}>
      <svg width={rect.w} height={rect.h} viewBox={`0 0 360 ${height}`} style={{ borderRadius: rect.w * 0.012 }} aria-hidden="true">
        <rect width="360" height={height} fill={LOOK.ocean} />
        <path d={LAND} fill={LOOK.land} stroke={LOOK.land} strokeWidth="1" strokeLinejoin="round" />
        <path className="night" d={night} fill={LOOK.night} fillOpacity={LOOK.nightAlpha} stroke={LOOK.night} strokeOpacity={LOOK.nightAlpha / 2} strokeWidth="9" />
        <circle cx={sunX} cy={sunY} r="9" fill="#ffd23f" opacity="0.3" />
        <circle cx={sunX} cy={sunY} r="4.5" fill="#ffd23f" />
      </svg>
      <span className="halo" style={{ left: sunX * scale - 9 * scale, top: sunY * scale - 9 * scale, width: 18 * scale, height: 18 * scale }} />
      {dots.map((item, i) => (
        <span key={item.clock.city}>
          <span className="dot" style={{ left: item.x - dot / 2, top: item.y - dot / 2, width: dot, height: dot, background: LOOK.dot, borderWidth: dot * 0.25 }} />
          {spots[i] ? (
            <span
              className="tag"
              style={{
                left: spots[i].x, top: spots[i].y, width: item.tagW, height: item.tagH, lineHeight: `${item.tagH}px`, fontSize: size, borderRadius: size * 0.4, fontFamily: LOOK.digits,
              }}
            >
              {item.text}
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

function Card({
  clock, cell, name, date, className,
}) {
  const size = Math.min(cell.h * 0.42, cell.w * (clock.suffix ? 0.17 : 0.22));
  const label = Math.max(10, Math.min(size * 0.52, cell.w * 0.1));
  return (
    <div className={`card ${className}`} style={{ ...box(cell), background: LOOK.card, borderRadius: Math.min(cell.w, cell.h) * 0.12 }}>
      <div className="place">
        <Sky daylight={clock.daylight} size={label} color={LOOK.name} />
        <span className="name" style={{ fontSize: oneLine(name, cell.w * 0.78, label), color: LOOK.name, marginLeft: clock.daylight === null ? 0 : label * 0.3 }}>{name}</span>
      </div>
      <div className="time" style={{ fontSize: size, color: LOOK.fg, fontFamily: LOOK.digits }}>
        {clock.time}
        {clock.suffix ? <span className="suffix" style={{ fontSize: size * 0.4 }}>{clock.suffix}</span> : null}
      </div>
      {cell.h > size * 2.4 && date ? <div className="meta" style={{ fontSize: Math.max(9, size * 0.3), color: LOOK.name }}>{date}</div> : null}
    </div>
  );
}

function Board({
  clocks, sun, today, lng, time, width, height,
}) {
  const { t } = useTranslation();
  const strip = isStrip(width, height);
  const row = strip ? stripOf(width, height, clocks.length) : null;
  const perTurn = row ? row.fit : clocks.length;
  const turns = perTurn ? Math.ceil(clocks.length / perTurn) : 1;
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (turns < 2) return undefined;
    const timer = setInterval(() => setTurn((n) => n + 1), TURN_MS);
    return () => clearInterval(timer);
  }, [turns]);

  const nameOf = (city) => (city === LOCAL_CITY ? t('Local') : t(city));
  const dateOf = (day) => (day.weekday === undefined ? '' : shortDate(lng, t(WEEKDAYS[day.weekday]), day.day, t(MONTHS[day.month])));
  // the screen's own city has no place on the map, so nothing says whether the sun is up there but its hour
  const withSky = (clock) => ({ ...clock, daylight: PLACES[clock.city] ? isDaylight(sun, ...PLACES[clock.city]) : null });
  const shownClocks = clocks.map(withSky);

  const children = [];
  if (row) {
    const start = (turn % turns) * perTurn;
    children.push(<WorldMap key="map" rect={row.map} clocks={shownClocks} sun={sun} nameOf={nameOf} tags={false} />);
    row.cells.forEach((cell, i) => {
      // the last group is completed with the first cities, so the strip never shows a hole
      const clock = shownClocks[(start + i) % shownClocks.length];
      children.push(<Card key={clock.city} clock={clock} cell={cell} name={nameOf(clock.city)} date="" className="enter enter--1" />);
    });
    return <div className="board" style={{ width, height, background: LOOK.bg }}>{children}</div>;
  }

  const board = boardOf(width, height, clocks.length);
  return (
    <div className="board" style={{ width, height, background: LOOK.bg }}>
      {board.head ? (
        <div className="head enter" style={{ left: board.pad, top: board.headTop, width: width - board.pad * 2, height: board.head, lineHeight: `${board.head}px`, fontFamily: LOOK.digits }}>
          <span className="head__title" style={{ fontSize: oneLine(t('Day and night around the world'), (width - board.pad * 2) * 0.72, board.head * 0.46), color: LOOK.title }}>
            {t('Day and night around the world')}
          </span>
          <span className="head__date" style={{ fontSize: Math.min(board.head * 0.34, width * 0.035), color: LOOK.sub }}>{dateOf(today)}</span>
        </div>
      ) : null}
      <WorldMap rect={board.map} clocks={shownClocks} sun={sun} nameOf={nameOf} tags />
      {shownClocks.map((clock, i) => (
        <Card key={clock.city} clock={clock} cell={board.cells[i]} name={nameOf(clock.city)} date={dateOf(clock)} className={`enter enter--${(i % 4) + 1}`} />
      ))}
      <div className="board__bar" style={{ left: board.pad, top: height - board.pad * 0.6, width: width - board.pad * 2, height: Math.max(3, board.pad * 0.2) }}>
        <div className="board__bar-fill" style={{ background: LOOK.accent, animationDuration: `${time}ms`, WebkitAnimationDuration: `${time}ms` }} />
      </div>
    </div>
  );
}

export default Board;
