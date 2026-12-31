import { LOOK } from '@style';
import { clockSpot, onScreen, VIEW } from '../../lib/layout';

const RING = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
/** The disc's radius in its own drawing, which is four radii wide. */
const R = 15;

/**
 * The sun centred on `x`, `y`, its disc of radius `r` px: it swells and sends out a ring of light all the time it is on screen. It is drawn in
 * elements of its own, not inside the arc's drawing, so old WebViews can animate it.
 */
function Sun({
  x, y, r, faded,
}) {
  return (
    <div
      className="sun"
      style={{
        left: x - r * 2, top: y - r * 2, width: r * 4, height: r * 4, opacity: faded ? 0.55 : 1,
      }}
    >
      <div
        className="sun__wave"
        style={{
          left: r, top: r, width: r * 2, height: r * 2, backgroundColor: LOOK.sun,
        }}
      />
      <div className="sun__body">
        <svg viewBox={`${-2 * R} ${-2 * R} ${4 * R} ${4 * R}`} width="100%" height="100%" aria-hidden="true">
          <circle r={R * 1.7} fill={LOOK.ray} opacity="0.55" />
          {RING.map((a) => (
            <line
              key={a}
              x1={Math.cos(a) * R * 1.3}
              y1={Math.sin(a) * R * 1.3}
              x2={Math.cos(a) * R * 1.65}
              y2={Math.sin(a) * R * 1.65}
              stroke={LOOK.sun}
              strokeWidth={R * 0.16}
              strokeLinecap="round"
            />
          ))}
          <circle r={R} fill={LOOK.sun} />
        </svg>
      </div>
    </div>
  );
}

/**
 * The sky in a box of `width` by `height` px: the arc of the day, the part already covered, the sun on it and the time now. On a strip only the sun
 * is drawn.
 */
function Sky({
  width, height, point, progress, arc, faded, time,
}) {
  if (!arc) {
    return <Sun x={width / 2} y={height / 2} r={(Math.min(width, height) * R) / 60} faded={faded} />;
  }
  const room = {
    x: 0, y: 0, w: width, h: height,
  };
  const sun = onScreen(room, point);
  const at = onScreen(room, clockSpot(progress));
  const unit = sun.scale;
  return (
    <>
      <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} width="100%" height="100%" aria-hidden="true">
        <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke={LOOK.line} strokeWidth="1.6" strokeDasharray="3 5" />
        <path d={`M10 100 A90 90 0 0 1 ${point.x.toFixed(1)} ${point.y.toFixed(1)}`} fill="none" stroke={LOOK.accent} strokeWidth="3" strokeLinecap="round" />
        <path d="M-2 100 H202" stroke={LOOK.line} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <Sun x={sun.x} y={sun.y} r={12 * unit} faded={faded} />
      <div
        className="clock"
        style={{
          left: at.x - 29 * unit,
          top: at.y - 13 * unit,
          width: 58 * unit,
          height: 26 * unit,
          lineHeight: `${26 * unit - 2 * Math.max(1, 1.4 * unit)}px`,
          fontSize: 18 * unit,
          borderWidth: Math.max(1, 1.4 * unit),
          borderRadius: 13 * unit,
          borderColor: LOOK.accent,
          backgroundColor: LOOK.card,
          color: LOOK.accent,
        }}
      >
        {time}
      </div>
    </>
  );
}

export default Sky;
