import {
  useTemplate, useTemplateVal, useTemplateBoolVal,
} from '@dsplay/react-template-utils';
import buildTheme from '../util/neo/theme';
import { plateOf } from '../util/impact/palette';
import { contrast, parseColor } from '../util/color';
import { candidatesOf } from '../util/logo';

const first = (...values) => values.find((v) => v !== undefined && v !== null && v !== '');
const PRESET_BASE = { light: '#E4E9F0', dark: '#23272E' };

/**
 * Every template variable of twitter (spec redes-sociais-estilo-unico, section 1).
 * `style` picks the skin: `neo` (neomorphism) or `impact` (brutalist). The neo-only keys (`theme`, `background_color`, `relief_strength`)
 * are read in both and ignored in impact; `color_primary` is the accent of neo and the plate of impact, empty = the default of the style.
 * The legacy keys of twitter-basic (primary_color, secondary_color, bg_horizontal ...) are deliberately NOT read.
 * The user and the avatar come only from the media (`media.result.data.user`), never from a variable.
 */
export default function useSettings() {
  const styleVar = useTemplateVal('style', 'neo');
  const style = styleVar === 'impact' ? 'impact' : 'neo';
  const themeVar = useTemplateVal('theme', 'light');
  const mode = themeVar === 'dark' ? 'dark' : 'light';
  const backgroundColor = useTemplateVal('background_color', '');
  const colorPrimary = useTemplateVal('color_primary', '');
  const reliefStrength = useTemplateVal('relief_strength', 'normal');
  const backgroundImage = useTemplateVal('background_image', '');
  const backgroundImagePortrait = useTemplateVal('background_image_portrait', '');
  const showUser = useTemplateBoolVal('show_user', true);
  const showQrCode = useTemplateBoolVal('show_qr_code', true);
  const showDate = useTemplateBoolVal('show_date', true);
  const showMetrics = useTemplateBoolVal('show_metrics', true);
  const showNetworkIcon = useTemplateBoolVal('show_network_icon', true);
  const mediaFitVar = useTemplateVal('media_fit', 'contain');
  const companyLogo = useTemplateVal('logo', '');
  const companyLogoUrl = useTemplateVal('logo_url', '');
  const logoBackground = useTemplateVal('color_logo_background', '') || '#FFFFFF';
  const animationEnabled = useTemplateBoolVal('animation_enabled', true);
  // the dev flag is read from the address, never from a template variable (it must stay out of the CMS manifest)
  const raw = useTemplate() || {};
  const debug = /[?&]debug=1/.test(window.location.search) || raw.debug === 'true';

  // the skin of the style only: nothing of neo is computed in impact and the other way round
  let theme = null;
  let plate = '';
  if (style === 'neo') {
    const custom = parseColor(backgroundColor)
      && backgroundColor.trim().toLowerCase() !== PRESET_BASE[mode].toLowerCase();
    const preset = buildTheme({ mode, reliefStrength });
    const accent = parseColor(colorPrimary) ? colorPrimary : preset.primary;
    theme = custom
      ? buildTheme({
        mode: 'custom', background: backgroundColor, primary: accent, reliefStrength,
      })
      : { ...preset, primary: accent };
    // F-005: the accent is only used as a glyph / icon / handle color when it reads (4.5:1) on the base; else the text color
    theme.accentText = contrast(theme.primary, theme.base) >= 4.5 ? theme.primary : theme.text;
  } else {
    plate = plateOf(colorPrimary);
  }

  return {
    style,
    theme,
    plate,
    backgroundImage: first(backgroundImage) || '',
    backgroundImagePortrait: first(backgroundImagePortrait) || '',
    showUser,
    showQrCode,
    showDate,
    showMetrics,
    showNetworkIcon,
    mediaFit: mediaFitVar === 'cover' ? 'cover' : 'contain',
    companyLogo,
    companyLogoUrl,
    // no default logo in the networks: the tile exists only when the operator sent one (upload or link)
    hasLogo: candidatesOf(companyLogo, companyLogoUrl).length > 0,
    logoBackground,
    animationEnabled,
    debug,
  };
}
