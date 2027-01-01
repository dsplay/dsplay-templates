const ICON = 'M5.5 3v5a2.5 2.5 0 0 0 5 0V3 M8 3v18 M18.5 21V3c-2.5 1-4 4-4 7.5V14h4';

/** The media's icon: it pops in, then floats. */
function Mark({ style }) {
  return (
    <div className="mark" style={style}>
      <div className="mark__float">
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICON} />
        </svg>
      </div>
    </div>
  );
}

export default Mark;
