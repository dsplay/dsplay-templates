const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const BALLOONS = 'M3.5 4.5h12v9H9l-3.5 3v-3h-2z M7 11l2.5-4.5L12 11 M8 9.6h3 M18 9h2.5v8h-2v3l-3.5-3h-4';

function Drawing({
  path, width, dash, fill = 'none',
}) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill={fill} stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The speech balloons: they pop in, then swing and glow inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
function Mark({ style }) {
  return (
    <div className="mark" style={style}>
      <div className="mark__glow" />
      <div className="mark__rays"><Drawing path={RING} width="0.5" dash="3 2.4" /></div>
      <div className="mark__swing"><Drawing path={BALLOONS} width="1.6" /></div>
    </div>
  );
}

export default Mark;
