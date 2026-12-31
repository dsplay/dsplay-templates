import './fonts.sass';
import './style.sass';

export const FONTS = ['Poppins'];

/** Set inline: Android 6's WebView has no CSS variables. */
export const LOOK = {
  bg: 'linear-gradient(150deg, #2b3a67 0%, #4a6fa5 100%)',
  title: '#ffffff',
  accent: '#ffd166',
  digits: "'Poppins', sans-serif",
  text: "'Poppins', sans-serif",
  radius: 0.12,
  day: { card: 'linear-gradient(160deg, #bfe4ff 0%, #fff3cf 100%)', fg: '#10263f', name: '#10263f', sub: '#3d5875', icon: '#c96f05' },
  night: { card: 'linear-gradient(160deg, #17213f 0%, #2c2a5e 100%)', fg: '#ffffff', name: '#ffffff', sub: '#b9c0e8', icon: '#ffd166' },
};
