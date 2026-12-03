import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import './style.sass';

/**
 * The company logo tile: only the logo the operator sent (upload, then link); there is no default logo in the networks.
 * While it loads (max 8 s) the tile is reserved and empty; if it fails the layout drops the tile.
 */
function LogoTile({ rect }) {
  const { t } = useTranslation();
  const { settings, theme, logos } = useView();
  if (!settings.hasLogo || !rect || logos.company.status === 'none') {
    return null;
  }
  const loading = logos.company.status === 'loading';
  const src = logos.company.src;
  const background = settings.logoBackground;
  const style = {
    ...box(rect),
    backgroundColor: background,
    boxShadow: reliefShadow(theme, 'elevated1'),
    borderRadius: '1.2rem',
    visibility: loading ? 'hidden' : 'visible',
  };
  return (
    <div className="logo-tile" style={style}>
      {!loading && <img alt={t('Company')} src={src} />}
    </div>
  );
}

export default LogoTile;
