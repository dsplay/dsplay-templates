import { useTranslation } from 'react-i18next';
import { FittedText } from '@dsplay/react-template-utils';
import { useView } from '../../../../hooks/view-context';
import { box } from '../../layout';
import Icon from '../../../../components/icons';
import Avatar from '../avatar';

/** The network tile: white square, ink border 0.6 rem, flat ink glyph (SVG). */
export function NetworkTile({ rect, border = 0.6 }) {
  const { t } = useTranslation();
  const { settings } = useView();
  if (!settings.showNetworkIcon) {
    return null;
  }
  return (
    <div className="network-tile" style={{ ...box(rect), borderWidth: `${border}rem` }}>
      <Icon name="facebook" color="#141414" size={rect[2] * 0.58} label={t('Facebook')} />
    </div>
  );
}

/** Name (Oswald 700, caps) and @username (Roboto 700). `inline` (wide): one line. */
export function NameBlock({
  rect, user, sizes, inline = false,
}) {
  const name = String((user && user.name) || '').trim();
  const handle = String((user && (user.username || user.screen_name)) || '').trim().replace(/^@/, '');
  if (!name && !handle) {
    return null;
  }
  return (
    <div className={`name-block${inline ? ' inline' : ''}`} style={box(rect)}>
      {name && (
        <div className="user-name" style={{ fontSize: `${sizes.name}rem` }}>
          <FittedText text={name} max={1} min={0.6} lines={inline ? 1 : sizes.nameLines} />
        </div>
      )}
      {handle && <div className="user-handle" style={{ fontSize: `${sizes.user}rem` }}>{`@${handle}`}</div>}
    </div>
  );
}

/** The header block (spec: white, border 0.6, small hard shadow): avatar, name, network tile. */
function HeaderContent({ p, user }) {
  return (
    <>
      <Avatar rect={p.avatar} user={user} />
      <NameBlock rect={p.name} user={user} sizes={p.sizes} />
      <NetworkTile rect={p.tile} />
    </>
  );
}

export default HeaderContent;
