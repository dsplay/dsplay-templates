const ICON = 'M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10z M7.6 9.7C4.3 9.4 2.5 10 2.5 11.2c0 2 4.3 3.8 9.5 4s9.5-1 9.5-3c0-1-1.6-2-4.5-2.7 M19 4h.1 M4 5.5h.1 M20 19h.1';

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
