const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const HAT = 'M3 17h18 M2 17v2h20v-2 M5 17v-3a7 7 0 0 1 14 0v3 M10 7.3V5h4v2.3 M10 7.3V12 M14 7.3V12';

function Drawing({ path, width, dash }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The hard hat: it pops in, then swings and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
function Helmet({ style }) {
  return (
    <div className="helmet" style={style}>
      <div className="helmet__glow" />
      <div className="helmet__rays"><Drawing path={RING} width="0.5" dash="3 2.4" /></div>
      <div className="helmet__swing"><Drawing path={HAT} width="1.6" /></div>
    </div>
  );
}

export default Helmet;
