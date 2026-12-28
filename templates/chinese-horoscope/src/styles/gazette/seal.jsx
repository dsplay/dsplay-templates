import Hanzi from '../../components/hanzi';
import { ANIMAL_HANZI } from '../../lib/hanzi';

const RED = '#c8442b';

/** The red seal of the Gazette: the animal's character in paper colour on a red square, like a chop. */
function Seal({ id, className }) {
  return (
    <span className={`gazette-seal ${className}`} style={{ backgroundColor: RED, color: '#f3eee3' }}>
      <Hanzi chars={ANIMAL_HANZI[id] || ''} className="gazette-seal__animal" />
    </span>
  );
}

export default Seal;
