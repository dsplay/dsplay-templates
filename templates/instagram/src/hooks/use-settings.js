import { useTemplateVal, useTemplateBoolVal } from '@dsplay/react-template-utils';
import buildTheme from '../util/theme';
import { plateOf, inkOn } from '../util/plate';
import { contrast, parseColor } from '../util/color';
import { candidatesOf } from '../util/logo';

const PRESET_BASE = { light: '#E4E9F0', dark: '#23272E' };
// the accent of the network (Instagram) when `color_primary` is empty, measured on each neo base
const NETWORK_PRIMARY = { light: '#B3205F', dark: '#FF7AA8' };

const oneOf = (value, options, fallback) => (options.indexOf(value) >= 0 ? value : fallback);

/**
 * Every template variable of instagram (addendum redes-sociais-estilo-unico, section 1).
 * `style` picks the skin: `neo` builds the relief `theme`; `impact` builds the flat `plate`. The variables of the other skin are
 * read (the manifest needs the call) and ignored. `color_primary` empty = the default of the skin (and of the network), in code.
 * Name and photo of the user come only from the media (`media.result.data.user`), never from a variable.
 */
export default function useSettings() {
  const style = oneOf(useTemplateVal('style', 'neo'), ['neo', 'impact'], 'neo');
  const mode = oneOf(useTemplateVal('theme', 'light'), ['light', 'dark'], 'light');
  const backgroundColor = useTemplateVal('background_color', '');
  const colorPrimary = useTemplateVal('color_primary', '');
  const reliefStrength = oneOf(useTemplateVal('relief_strength', 'normal'), ['normal', 'strong'], 'normal');
  const backgroundImage = useTemplateVal('background_image', '');
  const backgroundImagePortrait = useTemplateVal('background_image_portrait', '');
  const displayMode = oneOf(useTemplateVal('display_mode', 'post'), ['post', 'image_only'], 'post');
  const showUser = useTemplateBoolVal('show_user', true);
  const showQrCode = useTemplateBoolVal('show_qr_code', true);
  const showDate = useTemplateBoolVal('show_date', true);
  const showMetrics = useTemplateBoolVal('show_metrics', true);
  const showNetworkIcon = useTemplateBoolVal('show_network_icon', true);
  const mediaFit = oneOf(useTemplateVal('media_fit', 'cover'), ['cover', 'contain'], 'cover');
  const companyLogo = useTemplateVal('logo', '') || '';
  const companyLogoUrl = useTemplateVal('logo_url', '');
  const logoBackground = useTemplateVal('color_logo_background', '') || '#FFFFFF';
  const animationEnabled = useTemplateBoolVal('animation_enabled', true);

  let theme = null;
  let plate = '';
  let onPlate = null;
  if (style === 'impact') {
    plate = plateOf(colorPrimary);
    onPlate = inkOn(plate);
  } else {
    const custom = parseColor(backgroundColor)
      && backgroundColor.trim().toLowerCase() !== PRESET_BASE[mode].toLowerCase();
    const accent = parseColor(colorPrimary) ? colorPrimary : NETWORK_PRIMARY[mode];
    const preset = buildTheme({ mode, reliefStrength });
    theme = custom
      ? buildTheme({
        mode: 'custom', background: backgroundColor, primary: accent, reliefStrength,
      })
      : { ...preset, primary: accent };
    // F-005: the accent is only used as the glyph / icon / @user color when it reads (4.5:1) on the base; else the text color
    theme.accentOk = contrast(theme.primary, theme.base) >= 4.5;
    theme.accentText = theme.accentOk ? theme.primary : theme.text;
  }

  return {
    style,
    theme,
    plate,
    onPlate,
    backgroundImage: String(backgroundImage || '').trim(),
    backgroundImagePortrait: String(backgroundImagePortrait || '').trim(),
    displayMode,
    showUser,
    showQrCode,
    showDate,
    showMetrics,
    showNetworkIcon,
    mediaFit,
    companyLogo,
    companyLogoUrl,
    // the DSPLAY logo is not drawn on the networks: a logo is shown only when the operator sent one (the app also drops it if it fails)
    showLogo: candidatesOf(companyLogo, companyLogoUrl).length > 0,
    logoBackground,
    animationEnabled,
  };
}
