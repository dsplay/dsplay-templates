import './fonts.sass';
import './style.sass';

export const FONTS = ['Space Grotesk', 'Poppins'];

/** Set inline: Android 6's WebView has no CSS variables. */
export const LOOK = {
  bg: 'linear-gradient(160deg, #f6f8fc 0%, #e7edf8 100%)',
  title: '#101828',
  accent: '#3056d3',
  digits: "'Space Grotesk', sans-serif",
  text: "'Poppins', sans-serif",
  radius: 0.12,
  day: { card: '#ffffff', fg: '#101828', name: '#475067', sub: '#5b6577', icon: '#3056d3' },
  night: { card: '#ffffff', fg: '#101828', name: '#475067', sub: '#5b6577', icon: '#3056d3' },
};
