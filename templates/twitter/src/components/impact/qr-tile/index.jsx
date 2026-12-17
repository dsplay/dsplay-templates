import { QrCode } from '@dsplay/react-template-utils';
import { useView } from '../../../hooks/view-context';
import { box, QR_PADDING } from '../../../util/impact/layout';
import './style.sass';

const QZ_RATE = 0.05;

/** The QR of the post link, black on white, inside the footer block. `rect` is [x, y, d, d] in rem. */
function QrTile({ rect, link }) {
  const { stage } = useView();
  const outer = (rect[2] - QR_PADDING * 2) * stage.remPx;
  const quietZone = outer * QZ_RATE;
  const size = Math.max(21, Math.floor(outer - quietZone * 2));
  return (
    <div className="qr-tile" style={{ ...box(rect), backgroundColor: '#FFFFFF' }}>
      <QrCode
        className="qr-code-centered"
        options={{
          text: link, width: size, height: size, quietZone, quietZoneColor: '#FFFFFF', colorDark: '#000000', colorLight: '#FFFFFF',
        }}
      />
    </div>
  );
}

export default QrTile;
