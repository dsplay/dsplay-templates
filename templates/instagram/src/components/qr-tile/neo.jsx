import { QRCodeSVG } from 'qrcode.react';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import './neo.sass';

/** The QR of the post: black on a fixed white tile (elevated 1), 21:1 whatever the theme. `tile` and `code` in rem. */
function QrTile({ link, tile, code }) {
  const { theme } = useView();
  return (
    <div
      className="qr-tile"
      style={{
        width: `${tile}rem`, height: `${tile}rem`, backgroundColor: '#FFFFFF', boxShadow: reliefShadow(theme, 'elevated1'),
      }}
    >
      <QRCodeSVG value={link} size={128} level="M" bgColor="#FFFFFF" fgColor="#000000" style={{ width: `${code}rem`, height: `${code}rem` }} />
    </div>
  );
}

export default QrTile;
