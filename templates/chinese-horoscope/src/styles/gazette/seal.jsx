import Animal from '../../components/animal';

const RED = '#c8442b';

/** The red seal of the Gazette: the animal in paper colour on a red square, like a stamp. */
function Seal({ id, className }) {
  return (
    <span className={`gazette-seal ${className}`} style={{ backgroundColor: RED }}>
      <Animal id={id} className="gazette-seal__animal" stroke="#f3eee3" strokeWidth={5} />
    </span>
  );
}

export default Seal;
