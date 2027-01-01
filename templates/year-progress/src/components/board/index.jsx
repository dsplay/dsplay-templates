import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import {
  boardOf, dotsIn, isStrip, oneLine,
} from '../../lib/layout';
import { lngOf, MONTH_NAMES, percentText } from '../../lib/model';
import './style.sass';

const box = (rect) => ({
  left: rect.x, top: rect.y, width: rect.w, height: rect.h,
});

/** How many blocks the meter of the graphite style has: one for each 5%. */
const CELLS = 20;

function Bar({ percent, height }) {
  return (
    <div className="bar" style={{ height, borderRadius: height / 2, background: LOOK.track }}>
      <div className="bar__fill" style={{ width: `${percent}%`, borderRadius: height / 2, background: LOOK.accent }} />
    </div>
  );
}

function Text({
  value, width, size, color, className = '',
}) {
  return <div className={`text ${className}`} style={{ fontSize: oneLine(value, width, size), color: color || LOOK.fg, fontFamily: LOOK.font }}>{value}</div>;
}

function Ring({
  rect, percent, text, label,
}) {
  const size = Math.min(rect.w, rect.h);
  const radius = 43;
  const length = 2 * Math.PI * radius;
  return (
    <div className="ring enter enter--2" style={box({
      x: rect.x + (rect.w - size) / 2, y: rect.y + (rect.h - size) / 2, w: size, h: size,
    })}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" stroke={LOOK.track} strokeWidth="9" />
        {/* a round cap draws a dot even for nothing */}
        {percent > 0 ? <circle className="ring__fill" cx="50" cy="50" r={radius} fill="none" stroke={LOOK.accent} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(length * percent) / 100} ${length}`} transform="rotate(-90 50 50)" /> : null}
      </svg>
      <div className="ring__text">
        <Text className="percent" value={text} width={size * 0.66} size={size * 0.25} />
        <Text value={label} width={size * 0.6} size={size * 0.09} color={LOOK.sub} />
      </div>
    </div>
  );
}

/** One dot for each day: the ones gone, today (which beats) and the ones to come. */
function Dots({ rect, day, total }) {
  const grid = dotsIn(rect, total);
  const spot = (i) => ({ x: ((i % grid.cols) + 0.5) * grid.cell, y: (Math.floor(i / grid.cols) + 0.5) * grid.cell });
  const circles = [];
  for (let i = 0; i < total; i += 1) {
    const { x, y } = spot(i);
    circles.push(<circle key={i} cx={x} cy={y} r={grid.cell * 0.33} fill={i < day - 1 ? LOOK.accent : LOOK.track} />);
  }
  const today = spot(day - 1);
  return (
    <div className="dots enter enter--2" style={box(grid)}>
      <svg width={grid.w} height={grid.h} viewBox={`0 0 ${grid.w} ${grid.h}`} aria-hidden="true">{circles}</svg>
      <span
        className="dots__today"
        style={{
          left: today.x - grid.cell * 0.48, top: today.y - grid.cell * 0.48, width: grid.cell * 0.96, height: grid.cell * 0.96, background: LOOK.today,
        }}
      />
    </div>
  );
}

/** A large percentage over a wide bar, or over a meter of blocks. */
function Big({
  rect, percent, text, cells,
}) {
  const size = Math.min(rect.h * 0.66, rect.w * 0.3);
  const height = Math.max(8, Math.min(rect.h * 0.16, size * 0.4));
  const full = Math.floor(percent / (100 / CELLS));
  return (
    <div className="big enter enter--2" style={box(rect)}>
      <Text className="percent" value={text} width={rect.w} size={size} color={cells ? LOOK.accent : LOOK.fg} />
      {cells ? (
        <div className="cells" style={{ height }}>
          {Array.from({ length: CELLS }, (unused, i) => (
            <span
              key={i}
              className={`cell${i === full ? ' cell--next' : ''}`}
              style={{
                left: `${i * (100 / CELLS) + 0.3}%`, width: `${100 / CELLS - 0.6}%`, background: i <= full ? LOOK.accent : LOOK.track, borderRadius: height * 0.12,
              }}
            />
          ))}
        </div>
      ) : <div className="big__bar"><Bar percent={percent} height={height} /></div>}
    </div>
  );
}

function Card({
  rect, label, percent, text, className,
}) {
  const size = Math.max(9, Math.min(rect.h * 0.24, rect.w * 0.076));
  const side = rect.w * 0.06;
  return (
    <div className={`card ${className}`} style={{ ...box(rect), background: LOOK.card, borderRadius: Math.min(rect.w, rect.h) * 0.12 }}>
      <div className="card__body" style={{ left: side, right: side }}>
        <div className="card__head" style={{ marginBottom: rect.h * 0.1 }}>
          <span className="card__label" style={{ fontSize: oneLine(label, rect.w * 0.52, size), color: LOOK.sub, fontFamily: LOOK.font }}>{label}</span>
          <span className="card__value" style={{ fontSize: size * 1.15, color: LOOK.fg, fontFamily: LOOK.font }}>{text}</span>
        </div>
        <Bar percent={percent} height={Math.max(4, rect.h * 0.09)} />
      </div>
    </div>
  );
}

function Board({
  progress, show, time, width, height,
}) {
  const { t, i18n } = useTranslation();
  const shown = (value) => percentText(value, lngOf(i18n.language));
  const {
    year, day, total, left, percent,
  } = progress;
  let remaining = t('{{left}} days left', { left });
  if (left === 1) remaining = t('1 day left');
  if (left === 0) remaining = t('Last day of the year');

  if (isStrip(width, height)) {
    const size = height * 0.34;
    return (
      <div className="board" style={{ width, height, backgroundColor: LOOK.bg }}>
        <div className="strip enter" style={{ left: height * 0.2, right: height * 0.2 }}>
          <span className="strip__year" style={{ fontSize: size, color: LOOK.fg, fontFamily: LOOK.font }}>{year}</span>
          <div className="strip__bar"><Bar percent={percent} height={Math.max(6, height * 0.16)} /></div>
          <span className="strip__percent percent" style={{ fontSize: size, color: LOOK.fg, fontFamily: LOOK.font }}>{shown(percent)}</span>
          {width / height >= 8 ? <span className="strip__left" style={{ fontSize: size * 0.6, color: LOOK.sub, fontFamily: LOOK.font }}>{remaining}</span> : null}
        </div>
      </div>
    );
  }

  const periods = [
    show.month && { key: 'month', label: t(MONTH_NAMES[progress.month.index]), percent: progress.month.percent },
    show.quarter && { key: 'quarter', label: t('Quarter {{quarter}}', { quarter: progress.quarter.number }), percent: progress.quarter.percent },
    show.week && { key: 'week', label: t('Week {{week}}', { week: progress.week.number }), percent: progress.week.percent },
  ].filter(Boolean);
  const board = boardOf(width, height, periods.length);
  const title = t('Progress of {{year}}', { year });
  const dayOf = t('Day {{day}} of {{total}}', { day, total });
  const lines = board.narrow ? [dayOf, remaining] : [`${dayOf} · ${remaining}`];

  let main;
  if (LOOK.main === 'ring') main = <Ring rect={board.main} percent={percent} text={shown(percent)} label={t('of {{year}}', { year })} />;
  else if (LOOK.main === 'dots') main = <Dots rect={board.main} day={day} total={total} />;
  else main = <Big rect={board.main} percent={percent} text={shown(percent)} cells={LOOK.main === 'cells'} />;

  return (
    <div className="board" style={{ width, height, backgroundColor: LOOK.bg }}>
      <div className="head enter" style={{ ...box(board.title), lineHeight: `${board.title.h}px` }}>
        <Text value={title} width={board.title.w} size={board.title.h * 0.74} />
      </div>
      <div className="head enter enter--1" style={{ ...box(board.info), lineHeight: `${board.info.h / lines.length}px` }}>
        {lines.map((line) => <Text key={line} className="info" value={line} width={board.info.w} size={(board.info.h / lines.length) * 0.7} color={LOOK.sub} />)}
      </div>
      {main}
      {periods.map((period, i) => <Card key={period.key} rect={board.cards[i]} label={period.label} percent={period.percent} text={shown(period.percent)} className={`enter enter--${i + 2}`} />)}
      <div className="board__bar" style={{ left: board.pad, top: height - board.pad * 0.5, width: width - board.pad * 2, height: Math.max(3, board.pad * 0.14) }}>
        <div className="board__bar-fill" style={{ background: LOOK.accent, animationDuration: `${time}ms`, WebkitAnimationDuration: `${time}ms` }} />
      </div>
    </div>
  );
}

export default Board;
