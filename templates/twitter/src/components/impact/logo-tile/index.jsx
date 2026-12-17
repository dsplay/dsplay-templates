import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { box } from '../../../util/impact/layout';
import './style.sass';

/**
 * The company logo tile: only the logo the operator sent (upload, then link); there is no default logo in the networks.
 * While it loads (max 8 s) the tile is reserved and empty; if it fails the layout drops the tile.
 */
function LogoTile({ rect }) {
  const { t } = useTranslation();
  const { settings, logos } = useView();
  if (!settings.hasLogo || !rect || logos.company.status === 'none') {
    return null;
  }
  const loading = logos.company.status === 'loading';
  const src = logos.company.src;
  const background = settings.logoBackground;
  return (
    <div className="logo-tile" style={{ ...box(rect), backgroundColor: background, visibility: loading ? 'hidden' : 'visible' }}>
      {!loading && <img alt={t('Company')} src={src} />}
    </div>
  );
}

export default LogoTile;
