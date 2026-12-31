import './fonts.sass';
import './style.sass';

export const FONTS = ['Space Grotesk', 'Poppins'];

/** Set inline: Android 6's WebView has no CSS variables. */
export const LOOK = {
  bg: 'linear-gradient(150deg, #05131c 0%, #0b2b3a 100%)',
  title: '#ffffff',
  accent: '#5ff5d8',
  digits: "'Space Grotesk', sans-serif",
  text: "'Poppins', sans-serif",
  radius: 0.1,
  day: { card: 'rgba(255, 255, 255, 0.07)', fg: '#5ff5d8', name: '#c5e4ec', sub: '#9fc4cf', icon: '#5ff5d8' },
  night: { card: 'rgba(255, 255, 255, 0.07)', fg: '#5ff5d8', name: '#c5e4ec', sub: '#9fc4cf', icon: '#5ff5d8' },
};
