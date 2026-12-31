import './fonts.sass';
import './style.sass';

export const FONTS = ['JetBrains Mono', 'Poppins'];

/** Set inline: Android 6's WebView has no CSS variables. */
export const LOOK = {
  bg: 'linear-gradient(160deg, #101216 0%, #1b1e25 100%)',
  title: '#ffffff',
  accent: '#ffc43d',
  digits: "'JetBrains Mono', monospace",
  text: "'Poppins', sans-serif",
  radius: 0.06,
  flap: true,
  day: { card: '#22262f', fg: '#ffc43d', name: '#ffffff', sub: '#b9bfca', icon: '#ffc43d' },
  night: { card: '#22262f', fg: '#ffc43d', name: '#ffffff', sub: '#b9bfca', icon: '#ffc43d' },
};
