const ICON = 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8 M3 3v5h5 M12 7v5l4 2';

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
