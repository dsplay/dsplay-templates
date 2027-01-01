const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const MARK = 'M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l7-7 M16 4.5 19 5l.5 3';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The mark of the media: it pops in, then moves (a target that beats) and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
function Emblem({ style }) {
  return (
    <div className="emblem" style={style}>
      <div className="emblem__glow" />
      <div className="emblem__rays"><Drawing path={RING} width="0.5" dash="3 2.4" /></div>
      <div className="emblem__swing"><Drawing path={MARK} width="1.6" /></div>
    </div>
  );
}

export default Emblem;
