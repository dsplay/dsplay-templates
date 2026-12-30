import { radial } from '../../lib/colors';

const RING = 'M12 .8a11.2 11.2 0 1 1 0 22.4a11.2 11.2 0 1 1 0-22.4';
const CLOTH = 'M5 4c3-2 6 1.8 9 .4s3.6-1.2 5-.8v9.6c-1.4-.4-2-.6-5 .8s-6-2.4-9-.4z';
const POLE = 'M5 2.5v19';

/** The flag: it pops in, then waves and glows inside a turning dashed ring. The animated parts are divs, which old WebViews transform reliably. */
function Flag({ style, color }) {
  return (
    <div className="mark" style={style}>
      <div className="mark__glow" style={{ backgroundImage: radial(color, 0.4, 68) }} />
      <div className="mark__rays">
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" fill="none" stroke={color} strokeWidth="0.5" strokeDasharray="3 2.4" strokeLinecap="round">
          <path d={RING} />
        </svg>
      </div>
      <div className="mark__swing">
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={CLOTH} fill={color} stroke={color} />
          <path d={POLE} fill="none" stroke="currentColor" />
        </svg>
      </div>
    </div>
  );
}

export default Flag;
