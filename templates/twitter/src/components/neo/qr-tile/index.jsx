import { QrCode } from '@dsplay/react-template-utils';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box, QR_PADDING } from '../../../util/neo/layout';
import './style.sass';

const QZ_RATE = 0.05;

/** The QR of the post link on an elevated white tile (black on white, 21:1). `rect` is [x, y, d, d] in rem. */
function QrTile({ rect, link }) {
  const { stage, theme } = useView();
  const outer = (rect[2] - QR_PADDING * 2) * stage.remPx;
  const quietZone = outer * QZ_RATE;
  const size = Math.max(21, Math.floor(outer - quietZone * 2));
  const style = {
    ...box(rect),
    backgroundColor: '#FFFFFF',
    boxShadow: reliefShadow(theme, 'elevated1'),
  };
  return (
    <div className="qr-tile" style={style}>
      <QrCode
        className="qr-code-centered"
        options={{
          text: link,
          width: size,
          height: size,
          quietZone,
          quietZoneColor: '#FFFFFF',
          colorDark: '#000000',
          colorLight: '#FFFFFF',
        }}
      />
    </div>
  );
}

export default QrTile;
