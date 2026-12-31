import { LOOK } from '@style';
import { litPath, MOON_RADIUS } from '../../lib/model';

const CRATERS = [[-18, -14, 9], [14, 8, 12], [-10, 22, 6], [20, -24, 5], [-30, 8, 3.5]];

/** The moon as it looks: the dark disc, the lit part and, on the large one, the craters. */
function Moon({
  illumination, waxing, south, size, craters = false,
}) {
  const { d, flip } = litPath(illumination, waxing, south);
  return (
    <svg className="moon" viewBox="-50 -50 100 100" width={size} height={size} aria-hidden="true">
      <circle r={MOON_RADIUS} fill={LOOK.dark} />
      <g transform={flip}>
        <path d={d} fill={LOOK.lit} />
      </g>
      {craters && (
        <g fill={LOOK.crater} opacity="0.38">
          {CRATERS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
        </g>
      )}
    </svg>
  );
}

export default Moon;
