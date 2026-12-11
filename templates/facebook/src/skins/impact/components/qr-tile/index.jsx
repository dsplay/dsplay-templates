import { QrCode } from '@dsplay/react-template-utils';
import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { box } from '../../layout';

/**
 * The QR of the post: black on a white tile (the quiet zone is the tile padding). `rect` [x, y, s, s] rem, `qrRem` the QR side.
 * The QR is drawn in px (canvas) from rem and the current scale.
 */
function QrTile({ rect, qrRem, link }) {
  const { t } = useTranslation();
  const { stage } = useView();
  if (!link) {
    return null;
  }
  const size = Math.max(21, Math.floor(qrRem * stage.remPx));
  return (
    <div className="qr-tile" role="img" aria-label={t('QR code of the post')} style={box(rect)}>
      <QrCode
        className="qr-code-centered"
        options={{
          text: link, width: size, height: size, quietZone: 0, colorDark: '#000000', colorLight: '#FFFFFF',
        }}
      />
    </div>
  );
}

export default QrTile;
