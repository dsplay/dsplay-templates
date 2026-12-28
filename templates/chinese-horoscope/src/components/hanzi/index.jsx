import { ANIMAL_HANZI, ELEMENT_HANZI, ganzhiOf } from '../../lib/hanzi';
import { GLYPHS } from './glyphs';
import './style.sass';

/** Chinese characters drawn as SVG paths in the current text colour, side by side. */
function Hanzi({ chars, className = '', tint }) {
  const list = [...chars].filter((char) => GLYPHS[char]);
  if (!list.length) return null;
  return (
    <svg className={`hanzi ${className}`} viewBox={`0 0 ${list.length * 100} 100`} fill="currentColor" style={tint ? { color: tint } : undefined} role="img" aria-label={list.join('')}>
      {list.map((char, i) => <path key={`${char}-${i * 100}`} d={GLYPHS[char]} transform={`translate(${i * 100} 0)`} />)}
    </svg>
  );
}

/**
 * The animal's character over the corner of its drawing. Only its place and size are shared: each style draws it its own way (`.hanzi-seal` in the
 * style's sass), taking `tint`, the element's colour, as the current colour.
 */
export const AnimalSeal = ({ id, tint }) => (
  <span className="hanzi-seal" style={tint ? { color: tint } : undefined}><Hanzi chars={ANIMAL_HANZI[id] || ''} /></span>
);

/** The element's character, in front of the element's name. */
export const ElementMark = ({ element, tint }) => <Hanzi chars={ELEMENT_HANZI[element] || ''} className="hanzi--inline" tint={tint} />;

/** The name of the Chinese year, after a heading. */
export const YearMark = ({ year }) => <Hanzi chars={ganzhiOf(year)} className="hanzi--year" />;

export default Hanzi;
