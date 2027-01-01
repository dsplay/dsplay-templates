const ICON = 'M4 4h16v16H4z M7 7h10v10H7z M7 15l3-3.5 2.5 2.5 2-2 2.5 3 M14.5 9.5h.1';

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
