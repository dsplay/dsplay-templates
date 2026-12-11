import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import { box } from '../../layout';
import Icon from '../../../../components/icons';

/**
 * The network seal: a notched circle with the flat Facebook "f" (spec facebook-neo, section 2). `rect` is [x, y, d, d] in rem.
 * `flat` (the wide format): just the glyph, no notch.
 */
function Seal({ rect, flat = false }) {
  const { t } = useTranslation();
  const { theme, settings } = useView();
  if (!settings.showNetworkIcon) {
    return null;
  }
  if (flat) {
    return (
      <div className="seal flat" style={box(rect)}>
        <Icon name="facebook" color={theme.accentText} size={rect[2]} label={t('Facebook')} />
      </div>
    );
  }
  const glyph = Math.max(rect[2] - 5, 2);
  return (
    <div className="seal" style={{ ...box(rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset') }}>
      <Icon name="facebook" color={theme.accentText} size={glyph} label={t('Facebook')} />
    </div>
  );
}

export default Seal;
