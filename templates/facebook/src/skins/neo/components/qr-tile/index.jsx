import { QrCode } from '@dsplay/react-template-utils';
import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import { box, QR_PADDING } from '../../layout';

/**
 * The QR of the post: black on a white raised tile (21:1), the quiet zone is the tile padding (2 rem).
 * `rect` is [x, y, s, s] in rem; the QR itself is drawn in px (canvas) from the tile minus the padding.
 */
function QrTile({ rect, link }) {
  const { t } = useTranslation();
  const { theme, stage } = useView();
  if (!link) {
    return null;
  }
  const size = Math.max(21, Math.floor((rect[2] - QR_PADDING * 2) * stage.remPx));
  return (
    <div
      className="qr-tile"
      role="img"
      aria-label={t('QR code of the post')}
      style={{
        ...box(rect), backgroundColor: '#FFFFFF', boxShadow: reliefShadow(theme, 'elevated1'), padding: `${QR_PADDING}rem`,
      }}
    >
      <QrCode
        className="qr-code-centered"
        options={{
          text: link,
          width: size,
          height: size,
          quietZone: 0,
          colorDark: '#000000',
          colorLight: '#FFFFFF',
        }}
      />
    </div>
  );
}

export default QrTile;
