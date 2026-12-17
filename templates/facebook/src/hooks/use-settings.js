import { useTemplateVal, useTemplateBoolVal } from '@dsplay/react-template-utils';
import buildTheme from '../skins/neo/theme';
import {
  normalizePlate, readableOn, INK, DEFAULT_PLATE,
} from '../skins/impact/ink';
import { contrast, parseColor } from '../util/color';

const PRESET_BASE = { light: '#E4E9F0', dark: '#23272E' };
// the Facebook accent of the neomorphic family (spec facebook-neo, section 3) and the impact plate
const PRESET_PRIMARY = { light: '#1F5FA3', dark: '#6DB3F2' };

const clean = (value) => String(value || '').trim();
// colors stored by the CMS come without the #
const hex = (value) => {
  const v = clean(value);
  return /^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ? `#${v}` : v;
};

/**
 * Every template variable of facebook. `style` (neo | impact, neo by default) picks the skin; `color_primary` is the accent
 * of the neo skin and the plate of the impact one (empty = the default of the style). `theme`, `background_color`,
 * `relief_strength` and `show_text_panel` belong to neo only: impact reads and ignores them. There is no `show_logo`:
 * the logo is drawn when the operator sends one. The keys of the old facebook-posts are NOT read.
 */
export default function useSettings() {
  const styleVar = useTemplateVal('style', 'neo');
  const style = clean(styleVar).toLowerCase() === 'impact' ? 'impact' : 'neo';
  const themeVar = useTemplateVal('theme', 'light');
  const mode = themeVar === 'dark' ? 'dark' : 'light';
  const backgroundColor = hex(useTemplateVal('background_color', ''));
  const colorPrimary = hex(useTemplateVal('color_primary', ''));
  const reliefStrength = useTemplateVal('relief_strength', 'normal');
  const backgroundImage = useTemplateVal('background_image', '');
  const backgroundImagePortrait = useTemplateVal('background_image_portrait', '');
  const showUser = useTemplateBoolVal('show_user', true);
  const showQrCode = useTemplateBoolVal('show_qr_code', true);
  const showDate = useTemplateBoolVal('show_date', true);
  const showMetrics = useTemplateBoolVal('show_metrics', true);
  const showNetworkIcon = useTemplateBoolVal('show_network_icon', true);
  const showTextPanel = useTemplateBoolVal('show_text_panel', true);
  const mediaFitVar = useTemplateVal('media_fit', 'contain');
  const companyLogo = useTemplateVal('logo', '') || '';
  const companyLogoUrl = useTemplateVal('logo_url', '');
  const logoBackground = hex(useTemplateVal('color_logo_background', '')) || '#FFFFFF';
  const animationEnabled = useTemplateBoolVal('animation_enabled', true);

  const common = {
    style,
    backgroundImage: clean(backgroundImage),
    backgroundImagePortrait: clean(backgroundImagePortrait),
    showUser,
    showQrCode,
    showDate,
    showMetrics,
    showNetworkIcon,
    mediaFit: mediaFitVar === 'cover' ? 'cover' : 'contain',
    companyLogo,
    companyLogoUrl,
    logoBackground,
    animationEnabled,
  };

  if (style === 'impact') {
    const plate = normalizePlate(colorPrimary || DEFAULT_PLATE);
    const mark = readableOn(plate);
    return {
      ...common,
      plate,
      // text painted straight on the plate (bars) and the marker of #hashtags
      onPlate: mark.ink,
      plateIsUnreadable: mark.onPaper,
      ink: INK,
    };
  }

  const custom = parseColor(backgroundColor)
    && backgroundColor.trim().toLowerCase() !== PRESET_BASE[mode].toLowerCase();
  const primary = parseColor(colorPrimary) ? colorPrimary : PRESET_PRIMARY[mode];
  const theme = custom
    ? buildTheme({
      mode: 'custom', background: backgroundColor, primary, reliefStrength,
    })
    : { ...buildTheme({ mode, reliefStrength }), primary };
  // F-005: the accent is only used as text/icon color when it reads (4.5:1) on the base; else the text color
  theme.accentText = contrast(theme.primary, theme.base) >= 4.5 ? theme.primary : theme.text;
  theme.onPrimary = contrast('#FFFFFF', theme.primary) >= contrast('#151618', theme.primary) ? '#FFFFFF' : '#151618';
  return { ...common, theme, showTextPanel };
}
