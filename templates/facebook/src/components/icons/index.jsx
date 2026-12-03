import './style.sass';
// Flat one-color glyphs (no animation on SVG, spec redes-sociais-neo-base section 9). Every path fits a 24x24 box.

const PATHS = {
  facebook: 'M13.5 22v-8.2h2.8l.5-3.4h-3.3V8.3c0-1 .3-1.7 1.8-1.7H17V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.7H7.5v3.4h2.8V22h3.2z',
  reactions: 'M2 10h4v11H2zM8 21V10.6l4.4-7.2c1.3-.2 2.2.9 2.2 2V9H20c1.2 0 2.1 1.1 1.9 2.3l-1.4 7.6c-.2 1.2-1 2.1-2.3 2.1H8z',
  comments: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8.5L6 21.5V17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
  shares: 'M14 3.5l8 7.2-8 7.3v-4.4c-4.6 0-7.8 1.4-10.5 5.3.5-6 4-10.2 10.5-11z',
  play: 'M6 3.5l14 8.5-14 8.5z',
};

/** @param {{ name: 'facebook' | 'reactions' | 'comments' | 'shares' | 'play', color: string, size: number, label?: string }} props size in rem */
function Icon({
  name, color, size, label,
}) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      style={{ width: `${size}rem`, height: `${size}rem` }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <path d={PATHS[name]} fill={color} />
    </svg>
  );
}

export default Icon;
