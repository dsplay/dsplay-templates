const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const MARK = 'M12 20.2C6.5 16.4 3.5 13.3 3.5 9.6a4.4 4.4 0 0 1 8.5-1.7 4.4 4.4 0 0 1 8.5 1.7c0 3.7-3 6.8-8.5 10.6z M6.5 11.6h3l1.3-2.4 2.2 4.6 1.4-2.2h3.1';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The mark of the media: it pops in, then moves (a heart that beats) and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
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
