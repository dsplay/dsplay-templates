const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const MARK = 'M5 11a6.5 5.5 0 0 1 6.5-5h2A6 6 0 0 1 19 9.5l2 .5v4l-2.2.6-1.3 1.6V19h-3v-1.6h-3V19h-3v-2.6A5.8 5.8 0 0 1 5 11z M10.5 8.6h4 M16.2 11.2h.1';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The mark of the media: it pops in, then moves (a piggy bank that hops) and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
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
