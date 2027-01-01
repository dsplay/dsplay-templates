const ICON = 'M4 4h16v12h-9l-5 4v-4H4z M9.8 8a2.2 2.2 0 1 1 3.2 2c-.7.4-1 .7-1 1.3 M12 13.5v.1';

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
