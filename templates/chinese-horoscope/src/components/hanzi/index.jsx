import { ANIMAL_HANZI, ELEMENT_HANZI, ganzhiOf } from '../../lib/hanzi';
import { GLYPHS } from './glyphs';
import './style.sass';

/** Chinese characters drawn as SVG paths in the current text colour, side by side. */
function Hanzi({ chars, className = '' }) {
  const list = [...chars].filter((char) => GLYPHS[char]);
  if (!list.length) return null;
  return (
    <svg className={`hanzi ${className}`} viewBox={`0 0 ${list.length * 100} 100`} fill="currentColor" role="img" aria-label={list.join('')}>
      {list.map((char, i) => <path key={`${char}-${i * 100}`} d={GLYPHS[char]} transform={`translate(${i * 100} 0)`} />)}
    </svg>
  );
}

/** The chop over the corner of an animal's drawing. */
export const AnimalSeal = ({ id }) => (
  <span className="hanzi-seal"><Hanzi chars={ANIMAL_HANZI[id] || ''} /></span>
);

/** The element's character, in front of the element's name. */
export const ElementMark = ({ element }) => <Hanzi chars={ELEMENT_HANZI[element] || ''} className="hanzi--inline" />;

/** The name of the Chinese year, after a heading. */
export const YearMark = ({ year }) => <Hanzi chars={ganzhiOf(year)} className="hanzi--year" />;

export default Hanzi;
