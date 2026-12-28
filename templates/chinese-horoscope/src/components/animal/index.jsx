import { AnimalSeal } from '../hanzi';
import { ART } from './art';

/**
 * One of the twelve animals, our own line drawing (art.js, a 100 x 100 box), which every style colours its own way: `stroke` the outlines, `fill` the
 * inside of the shapes, `ink` the eyes, nose and details, `glow` a wide faint line behind the outlines and `stars` dots where the lines start. Static SVG;
 * the idle motion moves the HTML box around it (see the western horoscope's styles/_idle.sass).
 */
function Animal({
  id, className = '', seal = true, tint, idle = false, stroke = 'currentColor', strokeWidth = 2, fill = 'none', ink, glow, stars, label,
}) {
  const art = ART[id];
  const detail = ink || stroke;
  return (
    <span className={`glyph-box ${className}`}>
      <span className="animal__stage">
      {/* the idle motion is on a box of its own, so that the entrance can move the outer one */}
      <span className={`animal__move${idle ? ' idle-glyph' : ''}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          role={label ? 'img' : undefined}
          aria-label={label}
          aria-hidden={label ? undefined : 'true'}
        >
          {glow && (
            <g stroke={glow} strokeWidth={strokeWidth * 4} strokeOpacity="0.28">
              {art.shapes.map((d) => <path key={d} d={d} />)}
            </g>
          )}
          <g stroke={stroke} strokeWidth={strokeWidth} fill={fill}>
            {art.shapes.map((d) => <path key={d} d={d} />)}
          </g>
          <g stroke={detail} strokeWidth={strokeWidth * 0.8}>
            {art.lines.map((d) => <path key={d} d={d} />)}
          </g>
          <g fill={detail}>
            {art.dots.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
            {art.solid.map((d) => <path key={d} d={d} />)}
          </g>
          {stars && (
            <g fill={stars}>
              {art.shapes.map((d) => {
                const [, x, y] = d.split(/[MCLQ ]+/);
                return <circle key={d} cx={x} cy={y} r={strokeWidth * 1.3} />;
              })}
            </g>
          )}
        </svg>
      </span>
      {/* the chop goes on the drawings that are read out, the big ones; the little ones have no label */}
      {label && seal && <AnimalSeal id={id} tint={tint} />}
      </span>
    </span>
  );
}

export default Animal;
