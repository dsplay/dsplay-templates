import { QRCodeSVG } from 'qrcode.react';
import { PAPER } from '../../util/plate';
import './impact.sass';

/** The QR of the post: black on a white square (the silence zone is the tile's padding). `tile` and `code` in rem. */
function QrTile({ link, tile, code }) {
  return (
    <div className="qr-tile" style={{ width: `${tile}rem`, height: `${tile}rem`, backgroundColor: PAPER }}>
      <QRCodeSVG value={link} size={128} level="M" bgColor="#FFFFFF" fgColor="#000000" style={{ width: `${code}rem`, height: `${code}rem` }} />
    </div>
  );
}

export default QrTile;
