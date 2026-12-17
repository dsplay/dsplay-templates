import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import { box } from '../../util/layout-neo';
import { InstagramIcon } from '../icons';
import './neo.sass';

/** The notched circular seal holding the Instagram glyph (relief formats). `rect` is [x, y, d, d] in rem; `size` = diameter. */
function Seal({ rect, size }) {
  const { t } = useTranslation();
  const { theme } = useView();
  const style = {
    ...(rect ? box(rect) : { width: `${size}rem`, height: `${size}rem` }),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'inset'),
  };
  return (
    <div className="seal" style={style}>
      <InstagramIcon color={theme.accentText} label={t('Instagram')} />
    </div>
  );
}

export default Seal;
