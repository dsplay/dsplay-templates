const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const QUOTES = 'M4 7h6v6c0 2.8-1.6 4.4-4 5v-2.2c1.2-.4 1.9-1.3 2-2.8H4z M14 7h6v6c0 2.8-1.6 4.4-4 5v-2.2c1.2-.4 1.9-1.3 2-2.8h-4z';

function Drawing({
  path, width, dash, fill = 'none',
}) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill={fill} stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The quotation marks: they pop in, then swing and glow inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
function Mark({ style }) {
  return (
    <div className="mark" style={style}>
      <div className="mark__glow" />
      <div className="mark__rays"><Drawing path={RING} width="0.5" dash="3 2.4" /></div>
      <div className="mark__swing"><Drawing path={QUOTES} width="1.6" fill="currentColor" /></div>
    </div>
  );
}

export default Mark;
