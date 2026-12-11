import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import { box } from '../../layout';

/**
 * The company logo tile. The logo is optional and there is no default one: upload -> link -> nothing (no tile is drawn).
 * While the operator's logo loads (max 8 s) the tile is reserved and empty.
 */
function LogoTile({ rect }) {
  const { t } = useTranslation();
  const { settings, theme, logos } = useView();
  if (!rect || logos.company.status === 'none') {
    return null;
  }
  const loading = logos.company.status === 'loading';
  const style = {
    ...box(rect),
    backgroundColor: settings.logoBackground,
    boxShadow: reliefShadow(theme, 'elevated1'),
    borderRadius: '1.2rem',
    visibility: loading ? 'hidden' : 'visible',
  };
  return (
    <div className="logo-tile" style={style}>
      {!loading && <img alt={t('Company')} src={logos.company.src} />}
    </div>
  );
}

export default LogoTile;
