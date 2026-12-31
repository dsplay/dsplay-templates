import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import './style.sass';
import Moon from './moon';
import Next from './next';
import { fitFont, oneLine, stageOf } from '../../lib/layout';
import { longDate, MONTHS, TEXTS } from '../../lib/texts';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });
const late = (seconds) => ({ WebkitAnimationDelay: `${seconds}s`, animationDelay: `${seconds}s` });
const orbImage = (color) => `radial-gradient(circle, ${color} 0%, transparent 70%)`;
const glowImage = (color) => `radial-gradient(circle, ${color}55 0%, ${color}22 45%, transparent 70%)`;
const STARS = Array.from({ length: 26 }, (_, i) => i);

/** One line of text, centred vertically in its box. */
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

/** The whole screen: the moon, its phase and the next ones, at the size of the window. */
function Board({
  moon, lng, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const { kind } = stage;
  const strip = kind === 'strip';
  const short = Math.min(stage.width, stage.height);
  const month = (number) => t(MONTHS[number - 1]);

  const title = t('Moon phase');
  const titleMax = strip ? stage.height * 0.36 : kind === 'column' ? stage.width * 0.15 : short * 0.085;
  const titleSize = oneLine(title, stage.title.w, Math.min(titleMax, stage.title.h * 0.83));

  const lit = t('{{percent}}% lit', { percent: moon.illumination });
  const name = strip ? `${t(TEXTS[moon.phase].name)} · ${lit}` : t(TEXTS[moon.phase].name);
  const nameMax = {
    strip: stage.height * 0.42, column: stage.width * 0.17, wide: stage.height * 0.17,
  }[kind] || short * 0.1;
  const nameSize = fitFont(name, stage.name.w, stage.name.h, nameMax, 0.64);
  const date = longDate(lng, moon.day, month(moon.month)).toUpperCase();
  const big = Math.max(width, height) * 0.55;
  const disc = stage.moon.w;

  return (
    <div
      className={`board board--${kind}`}
      style={{
        width, height, backgroundColor: LOOK.bg, color: LOOK.fg,
      }}
    >
      <div className="orb orb--a" style={{ width: big, height: big, backgroundImage: orbImage(LOOK.orbA) }} />
      <div className="orb orb--b" style={{ width: big, height: big, backgroundImage: orbImage(LOOK.orbB) }} />
      {STARS.map((i) => {
        const size = Math.max(2, short * (i % 5 === 0 ? 0.008 : 0.004));
        return (
          <div
            key={i}
            className="star"
            style={{
              left: ((i * 0.618) % 1) * width,
              top: ((i * 0.382 * 3.7) % 1) * height,
              width: size,
              height: size,
              backgroundColor: LOOK.stars,
              ...lasting(2400 + (i % 5) * 700),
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
        <div className="sky enter enter--0" style={at(stage.moon)}>
          <div className="sky__glow" style={{ backgroundImage: glowImage(LOOK.lit) }} />
          {!strip && LOOK.ring !== 'transparent' && (
            <div className="sky__orbit">
              <svg viewBox="-60 -60 120 120" width={disc} height={disc} aria-hidden="true">
                <circle r="56" fill="none" stroke={LOOK.ring} strokeWidth="0.6" strokeDasharray="2 5" />
                <circle cx="56" cy="0" r="2.4" fill={LOOK.ring} />
              </svg>
            </div>
          )}
          <div className="sky__float" style={{ left: disc * 0.11, top: disc * 0.11 }}>
            <Moon illumination={moon.illumination} waxing={moon.waxing} south={moon.south} size={disc * 0.78} craters />
          </div>
        </div>
        <Cell className="title enter enter--1" box={stage.title} size={titleSize} color={LOOK.accent}>{title}</Cell>
        {stage.date && (
          <Cell className="date enter enter--2" box={stage.date} size={oneLine(date, stage.date.w, stage.date.h * 0.75, 0.75)} color={LOOK.sub}>{date}</Cell>
        )}
        <Cell className="name enter enter--2" box={stage.name} size={nameSize}>{name}</Cell>
        {stage.detail && (
          <Cell className="detail enter enter--3" box={stage.detail} size={oneLine(lit, stage.detail.w, stage.detail.h * 0.75)} color={LOOK.sub}>{lit}</Cell>
        )}
        {stage.next && <Next box={stage.next} items={moon.next} south={moon.south} kind={kind} lng={lng} />}
        <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
          <div className="board__bar-fill" style={{ ...lasting(time), backgroundColor: LOOK.accent }} />
        </div>
      </div>
    </div>
  );
}

export default Board;
