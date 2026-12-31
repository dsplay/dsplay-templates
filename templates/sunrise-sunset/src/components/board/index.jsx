import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import './style.sass';
import Sky from './sun';
import {
  oneLine, onArc, onScreen, stageOf,
} from '../../lib/layout';
import { clockAt, momentAt } from '../../lib/model';
import { longDate, MONTHS } from '../../lib/texts';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });
const late = (seconds) => ({ WebkitAnimationDelay: `${seconds}s`, animationDelay: `${seconds}s` });
const orbImage = (color) => `radial-gradient(circle, ${color} 0%, transparent 70%)`;
const SPARKS = Array.from({ length: 18 }, (_, i) => i);
const WEDGES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i * Math.PI) / 7;
  const corner = (a) => `${(Math.cos(a) * 100).toFixed(1)} ${(Math.sin(a) * 100).toFixed(1)}`;
  return `M0 0 L${corner(angle - 0.09)} L${corner(angle + 0.09)}Z`;
}).join(' ');

/** The light that turns behind the sun. Its own layer is kept no larger than the screen, for the players with little memory. */
function Rays({
  x, y, size, faded,
}) {
  return (
    <div
      className="rays"
      style={{
        left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: faded ? 0.55 : 1,
      }}
    >
      <svg viewBox="-100 -100 200 200" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id="ray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">
            <stop offset="0" stopColor={LOOK.ray} stopOpacity="0.7" />
            <stop offset="1" stopColor={LOOK.ray} stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={WEDGES} fill="url(#ray)" />
      </svg>
    </div>
  );
}

/** One line of text, centred in its box. */
function Cell({
  className, box, size, color, children,
}) {
  return (
    <div className={`cell ${className}`} style={at(box)}>
      <div
        className="cell__inner"
        style={{
          width: box.w, height: box.h, fontSize: size, color,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Sunrise or sunset: its name and time. `on` marks the one that comes next. */
function Card({
  className, box, label, time, on, strip, short,
}) {
  const labelSize = oneLine(label, box.w * 0.9, box.h * (strip ? 0.26 : 0.2), 0.58);
  const timeSize = Math.min(box.h * (strip ? 0.54 : 0.5), box.w / 3.4);
  const border = strip ? 0 : Math.max(2, short * 0.004);
  return (
    <div className={`card ${className}`} style={at(box)}>
      <div
        className={`card__inner ${on ? 'card__inner--on' : ''}`}
        style={{
          width: box.w,
          height: box.h,
          borderWidth: border,
          borderColor: on ? LOOK.accent : 'transparent',
          borderRadius: Math.min(box.w, box.h) * 0.12,
          backgroundColor: strip ? 'transparent' : LOOK.card,
        }}
      >
        <div className="card__content">
          <div className="card__label" style={{ fontSize: labelSize, color: LOOK.sub }}>{label}</div>
          <div className="card__time" style={{ fontSize: timeSize, color: on ? LOOK.accent : LOOK.fg }}>{time}</div>
        </div>
      </div>
    </div>
  );
}

/** The whole screen: the sun on its arc, when it rises and sets, at the size of the window. */
function Board({
  sun, now, lng, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const { kind } = stage;
  const strip = kind === 'strip';
  const short = Math.min(stage.width, stage.height);
  const {
    today, phase, progress, rise,
  } = momentAt(sun.days, now);
  const night = phase === 'after' || phase === 'polarNight';

  const title = t('Sun today');
  const titleMax = strip ? stage.height * 0.36 : kind === 'column' ? stage.width * 0.15 : short * 0.09;
  const titleSize = oneLine(title, stage.title.w, Math.min(titleMax, stage.title.h * 0.83));
  const date = longDate(lng, today.day, t(MONTHS[today.month - 1]));
  const city = sun.place.toUpperCase();
  // Beside the city's name where there is room, under it in a narrow box.
  const stacked = !!stage.date && stage.date.w < 360;
  const citySize = stage.date ? Math.min(stage.date.h * (stacked ? 0.46 : 0.7), stage.date.w / (stacked ? 9 : 16), oneLine(city, stage.date.w - (sun.google && !stacked ? 90 : 0), stage.date.h, 0.75)) : 0;

  const messages = {
    after: t('The sun has set'), polarDay: t('The sun does not set today'), polarNight: t('The sun does not rise today'),
  };
  const length = messages[phase] || t('{{hours}} h {{minutes}} min of daylight', { hours: Math.floor(today.minutes / 60), minutes: today.minutes % 60 });
  // The date goes with the daylight, at the foot: on one line where it can be read, on two otherwise. A strip has no room for it.
  const day = strip ? '' : date;
  let footSize = 0;
  let oneFoot = true;
  if (stage.length) {
    const both = day ? `${day} · ${length}` : length;
    oneFoot = strip || stage.length.w / (both.length * 0.55) >= Math.max(16, Math.min(stage.length.h * 0.5, short * 0.032));
    footSize = oneFoot
      ? oneLine(both, stage.length.w, stage.length.h * (strip ? 0.4 : 0.55), 0.57)
      : oneLine(length, stage.length.w, stage.length.h * 0.36, 0.57);
  }

  const point = onArc(progress);
  const where = strip
    ? {
      x: stage.sky.x + stage.sky.w / 2, y: stage.sky.y + stage.sky.h / 2, scale: 0,
    }
    : onScreen(stage.sky, point);
  const big = Math.max(width, height);
  const orb = big * 0.55;

  return (
    <div
      className={`board board--${kind}`}
      style={{
        width, height, backgroundColor: LOOK.bg, backgroundImage: LOOK.sky, color: LOOK.fg,
      }}
    >
      <div className="orb orb--a" style={{ width: orb, height: orb, backgroundImage: orbImage(LOOK.orbA) }} />
      <div className="orb orb--b" style={{ width: orb, height: orb, backgroundImage: orbImage(LOOK.orbB) }} />
      {SPARKS.map((i) => {
        const size = Math.max(2, short * (i % 4 === 0 ? 0.008 : 0.004));
        return (
          <div
            key={i}
            className="spark"
            style={{
              left: ((i * 0.618) % 1) * width,
              top: ((i * 0.382 * 3.7) % 1) * height,
              width: size,
              height: size,
              ...lasting(2600 + (i % 5) * 700),
              ...late((i % 7) * 0.4),
            }}
          />
        );
      })}
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(0, ${height}px) rotate(-90deg)`) : {}),
        }}
      >
        <Rays x={where.x} y={where.y} size={strip ? stage.height * 2.4 : big * 0.9} faded={night} />
        <div className="sky enter enter--0" style={at(stage.sky)}>
          <Sky
            width={stage.sky.w}
            height={stage.sky.h}
            point={point}
            progress={progress}
            arc={!strip}
            faded={night}
            time={strip ? '' : clockAt(sun.days, today, now)}
          />
        </div>
        <Cell className="title enter enter--1" box={stage.title} size={titleSize} color={LOOK.accent}>{title}</Cell>
        {stage.date && city && (
          <Cell className="place enter enter--2" box={stage.date} size={citySize} color={LOOK.fg}>
            <span className="place__name">{city}</span>
            {/* A city named by Google carries its attribution right by it, at the smallest size and grey they allow, never wrapped, translated or recased (Google Maps Platform policies). */}
            {sun.google && <span className={stacked ? 'credit credit--below' : 'credit'} translate="no">Google Maps</span>}
          </Cell>
        )}
        <Card
          className="card--rise enter enter--2"
          box={stage.rise}
          label={phase === 'after' ? t('Sunrise tomorrow') : t('Sunrise')}
          time={rise || '—'}
          on={phase === 'before' || phase === 'after'}
          strip={strip}
          short={short}
        />
        <Card className="card--set enter enter--3" box={stage.set} label={t('Sunset')} time={today.set || '—'} on={phase === 'up'} strip={strip} short={short} />
        {stage.length && (
          <Cell className="length enter enter--4" box={stage.length} size={footSize} color={LOOK.sub}>
            {day && <span className={oneFoot ? '' : 'length__line'}>{day}</span>}
            {day && oneFoot && ' · '}
            <span className={oneFoot ? '' : 'length__line'}>{length}</span>
          </Cell>
        )}
        <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
          <div className="board__bar-fill" style={{ ...lasting(time), backgroundColor: LOOK.accent }} />
        </div>
      </div>
    </div>
  );
}

export default Board;
