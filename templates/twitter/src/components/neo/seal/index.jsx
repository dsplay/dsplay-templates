import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import { XMark } from '../../icon';
import './style.sass';

/** The notched circular "visor" holding the X mark. `flat` = the bare glyph (the wide format). `rect` is [x, y, d, d] in rem. */
function Seal({ rect, flat }) {
  const { t } = useTranslation();
  const { theme } = useView();
  if (flat) {
    return (
      <div className="seal-flat" style={box(rect)}>
        <XMark color={theme.accentText} label={t('X')} />
      </div>
    );
  }
  const style = {
    ...box(rect),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'inset'),
  };
  return (
    <div className="seal" style={style}>
      <XMark color={theme.accentText} label={t('X')} />
    </div>
  );
}

export default Seal;
