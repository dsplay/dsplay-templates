const RAYS = 'M12 0v2.4 M12 21.6V24 M0 12h2.4 M21.6 12H24 M3.5 3.5l1.7 1.7 M18.8 18.8l1.7 1.7 M20.5 3.5l-1.7 1.7 M5.2 18.8l-1.7 1.7';
const BULB = 'M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z';

function Drawing({ path, width }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

/** The light bulb: it pops in, then swings and glows while the rays turn. The animated parts are divs, which old WebViews transform reliably. */
function Lamp({ style }) {
  return (
    <div className="lamp" style={style}>
      <div className="lamp__glow" />
      <div className="lamp__rays"><Drawing path={RAYS} width="1" /></div>
      <div className="lamp__swing"><Drawing path={BULB} width="1.6" /></div>
    </div>
  );
}

export default Lamp;
