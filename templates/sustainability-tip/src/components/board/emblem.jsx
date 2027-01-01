const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const MARK = 'M7 19H4.8a1.8 1.8 0 0 1-1.5-2.7L7 10 M11 19h8.2a1.8 1.8 0 0 0 1.6-2.7l-1.3-2.2 M14 16l-3 3 3 3 M8.3 13.6 7.2 9.5 3.1 10.6 M9.3 5.8l1.2-2a1.8 1.8 0 0 1 3.1 0l3.9 6.5 M13.4 9.6l4.1 1.1 1.1-4.1';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The mark of the media: it pops in, then moves (a recycling mark that turns) and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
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
