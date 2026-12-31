import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import { gridOf, isStrip, oneLine, stripOf } from '../../lib/layout';
import { differenceText } from '../../lib/model';
import { MONTHS, WEEKDAYS, shortDate } from '../../lib/texts';
import { LOCAL_CITY } from '../../lib/cities';
import './style.sass';

/** How long a group of cities stays on a strip that cannot show them all. */
export const TURN_MS = 6000;

const RAYS = 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1';

function Sky({ daylight, size, color }) {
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

/** The digits, the colon blinking; a departures board gives each digit its own flap. */
function Time({ clock, size, color }) {
  const [hours, minutes] = clock.time.split(':');
  const digits = (text) => (LOOK.flap
    ? text.split('').map((char, i) => (
      <span key={i} className="flap" style={{ width: size * 0.66, borderRadius: size * 0.1, margin: `0 ${size * 0.025}px` }}>{char}</span>
    ))
    : text);
  return (
    <div className="time" style={{
      fontSize: size, color, fontFamily: LOOK.digits, margin: LOOK.flap ? `${size * 0.06}px 0` : 0,
    }}
    >
      {digits(hours)}
      <span className="colon">:</span>
      {digits(minutes)}
      {clock.suffix ? <span className="suffix" style={{ fontSize: size * 0.32 }}>{clock.suffix}</span> : null}
    </div>
  );
}

/** How wide a time is, in digit sizes. */
const charsOf = (twelve) => (LOOK.flap ? 3.5 : 3.1) + (twelve ? 0.6 : 0);

function Board({
  clocks, twelve, lng, logo, time, width, height,
}) {
  const { t } = useTranslation();
  const strip = isStrip(width, height);
  const row = strip ? stripOf(width, height, clocks.length, !!logo) : null;
  const perTurn = row ? row.fit : clocks.length;
  const turns = Math.ceil(clocks.length / perTurn);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (turns < 2) return undefined;
    const timer = setInterval(() => setTurn((n) => n + 1), TURN_MS);
    return () => clearInterval(timer);
  }, [turns]);

  const nameOf = (city) => (city === LOCAL_CITY ? t('Local') : t(city));
  const box = (cell) => ({
    left: cell.x, top: cell.y, width: cell.w, height: cell.h,
  });
  const skinOf = (clock) => (clock.daylight ? LOOK.day : LOOK.night);

  const board = (children) => (
    <div className="board" style={{ width, height, background: LOOK.bg }}>
      {children}
    </div>
  );

  if (row) {
    const start = (turn % turns) * perTurn;
    // the last group is completed with the first cities, so the strip never shows a hole
    const shown = Array.from({ length: perTurn }, (_, i) => clocks[(start + i) % clocks.length]);
    return board(
      <>
        {row.logo ? <div className="logo" style={{ ...box(row.logo), backgroundImage: `url(${logo})` }} /> : null}
        {shown.map((clock, i) => {
          const skin = skinOf(clock);
          const cell = row.cells[i];
          const h = height;
          const name = oneLine(nameOf(clock.city), cell.w * 0.45, h * 0.24);
          const size = Math.min(h * 0.4, (cell.w * 0.42) / charsOf(twelve));
          return (
            <div key={clock.city} className="card card--strip enter enter--1" style={{ ...box(cell), background: skin.card, borderRadius: h * 0.12 }}>
              <Sky daylight={clock.daylight} size={Math.min(h * 0.32, cell.w * 0.12)} color={skin.icon} />
              <span className="name" style={{ fontSize: name, color: skin.name, fontFamily: LOOK.text, margin: `0 ${h * 0.12}px` }}>{nameOf(clock.city)}</span>
              <Time clock={clock} size={size} color={skin.fg} />
            </div>
          );
        })}
      </>,
    );
  }

  const grid = gridOf(width, height, clocks.length, charsOf(twelve));
  const { size } = grid;
  return board(
    <>
      {grid.head ? (
        <div
          className="head enter"
          style={{
            left: grid.pad, top: grid.pad, width: width - grid.pad * 2, height: grid.head, fontSize: grid.head * 0.46, lineHeight: `${grid.head * 0.8}px`, color: LOOK.title, fontFamily: LOOK.text,
          }}
        >
          <span className="head__title">{t('World time')}</span>
          {logo ? (
            <span className="logo logo--head" style={{ width: width * 0.22, height: grid.head * 0.8, backgroundImage: `url(${logo})` }} />
          ) : null}
        </div>
      ) : null}
      {clocks.map((clock, i) => {
        const skin = skinOf(clock);
        const cell = grid.cells[i];
        const name = Math.max(11, Math.min(size * 0.34, cell.w * 0.1));
        const small = Math.max(9, Math.min(size * 0.27, cell.w * 0.075));
        const date = clock.weekday === undefined ? '' : shortDate(lng, t(WEEKDAYS[clock.weekday]), clock.day, t(MONTHS[clock.month]));
        const difference = clock.city === LOCAL_CITY || clock.difference === null
          ? ''
          : (clock.difference ? differenceText(clock.difference) : t('same time'));
        const meta = [date, difference].filter(Boolean).join(' · ');
        return (
          <div key={clock.city} className={`card enter enter--${(i % 4) + 1}`} style={{ ...box(cell), background: skin.card, borderRadius: Math.min(cell.w, cell.h) * LOOK.radius }}>
            <div className="place">
              <Sky daylight={clock.daylight} size={name * 1.05} color={skin.icon} />
              <span className="name" style={{ fontSize: oneLine(nameOf(clock.city), cell.w * 0.78, name), color: skin.name, fontFamily: LOOK.text, marginLeft: name * 0.35 }}>{nameOf(clock.city)}</span>
            </div>
            <Time clock={clock} size={size} color={skin.fg} />
            {cell.h >= size * 2.1 && meta ? (
              <div className="meta" style={{ fontSize: oneLine(meta, cell.w * 0.9, small, 0.56), color: skin.sub, fontFamily: LOOK.text }}>{meta}</div>
            ) : null}
          </div>
        );
      })}
      <div className="board__bar" style={{ left: grid.pad, top: height - grid.pad * 0.6, width: width - grid.pad * 2, height: Math.max(3, grid.pad * 0.2) }}>
        <div className="board__bar-fill" style={{ background: LOOK.accent, animationDuration: `${time}ms`, WebkitAnimationDuration: `${time}ms` }} />
      </div>
    </>,
  );
}

export default Board;
