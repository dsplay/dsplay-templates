import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import './neo.sass';

/**
 * The company logo tile (flows with its row). Only the operator's logo is ever drawn (upload -> link); with no logo, or when it
 * fails to load, there is no tile at all. While it loads (max 8 s) the tile is reserved and empty. `size` = [w, h] rem.
 */
function LogoTile({ size }) {
  const { t } = useTranslation();
  const { settings, theme, logos } = useView();
  if (!settings.showLogo || !size) {
    return null;
  }
  const loading = logos.company.status === 'loading';
  const { src } = logos.company;
  const background = settings.logoBackground;
  const style = {
    width: `${size[0]}rem`,
    height: `${size[1]}rem`,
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
