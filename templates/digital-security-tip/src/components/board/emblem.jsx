const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const MARK = 'M12 3l7.5 2.8v5.4c0 4.6-3 8.2-7.5 9.8-4.5-1.6-7.5-5.2-7.5-9.8V5.8z M9 11.5h6v4.6H9z M10.2 11.5V10a1.8 1.8 0 0 1 3.6 0v1.5';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The mark of the media: it pops in, then moves (a shield that stirs) and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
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
