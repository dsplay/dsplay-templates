import { LOOK } from '@style';
import { VIEW } from '../../lib/layout';

const RING = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);

/** The sun itself at `x`, `y` of the drawing: its disc and the short rays round it. */
function Disc({ x, y, r }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 1.7} fill={LOOK.ray} opacity="0.55" />
      {RING.map((a) => (
        <line
          key={a}
          x1={x + Math.cos(a) * r * 1.3}
          y1={y + Math.sin(a) * r * 1.3}
          x2={x + Math.cos(a) * r * 1.65}
          y2={y + Math.sin(a) * r * 1.65}
          stroke={LOOK.sun}
          strokeWidth={r * 0.16}
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={LOOK.sun} />
    </g>
  );
}

/** The sky: the arc of the day, the part already covered, the sun on it and the time now. On a strip only the sun is drawn. */
function Sky({
  point, arc, faded, clock,
}) {
  if (!arc) {
    return (
      <svg viewBox="-30 -30 60 60" width="100%" height="100%" aria-hidden="true">
        <g opacity={faded ? 0.55 : 1}><Disc x={0} y={0} r={15} /></g>
      </svg>
    );
  }
  return (
    <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} width="100%" height="100%" aria-hidden="true">
      <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke={LOOK.line} strokeWidth="1.6" strokeDasharray="3 5" />
      <path d={`M10 100 A90 90 0 0 1 ${point.x.toFixed(1)} ${point.y.toFixed(1)}`} fill="none" stroke={LOOK.accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M-2 100 H202" stroke={LOOK.line} strokeWidth="2" strokeLinecap="round" />
      <g opacity={faded ? 0.55 : 1}><Disc x={point.x} y={point.y} r={12} /></g>
      {clock && (
        <g className="clock" transform={`translate(${clock.x.toFixed(1)} ${clock.y.toFixed(1)})`}>
          <rect x="-29" y="-13" width="58" height="26" rx="13" fill={LOOK.card} stroke={LOOK.accent} strokeWidth="1.4" />
          <text x="0" y="6.2" textAnchor="middle" fontSize="18" fontWeight="700" fill={LOOK.accent}>{clock.time}</text>
        </g>
      )}
    </svg>
  );
}

export default Sky;
