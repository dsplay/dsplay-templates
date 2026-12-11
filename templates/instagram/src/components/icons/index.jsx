import './style.sass';

// Flat, single-color symbols drawn here (no assets). Chrome 45 / Android 6 render inline SVG; none of them is animated.

/** The Instagram glyph: rounded square, lens and dot, one color. */
export function InstagramIcon({ color, label }) {
  return (
    <svg className="icon-instagram" viewBox="0 0 100 100" role="img" aria-label={label}>
      <rect x="14" y="14" width="72" height="72" rx="21" fill="none" stroke={color} strokeWidth="9" />
      <circle cx="50" cy="50" r="17" fill="none" stroke={color} strokeWidth="9" />
      <circle cx="71" cy="29" r="5.5" fill={color} />
    </svg>
  );
}

export function HeartIcon({ color }) {
  return (
    <svg className="icon-metric" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 86 C20 62 10 46 10 32 C10 20 19 12 30 12 C39 12 46 17 50 24 C54 17 61 12 70 12 C81 12 90 20 90 32 C90 46 80 62 50 86 Z" fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" />
    </svg>
  );
}

export function CommentIcon({ color }) {
  return (
    <svg className="icon-metric" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 12 C27 12 10 28 10 47 C10 58 16 68 25 74 L21 90 L40 80 C43 81 46 81 50 81 C73 81 90 65 90 47 C90 28 73 12 50 12 Z" fill="none" stroke={color} strokeWidth="9" strokeLinejoin="round" />
    </svg>
  );
}

/** The play triangle shown over a video thumbnail. */
export function PlayIcon({ color }) {
  return (
    <svg className="icon-play" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M32 18 L82 50 L32 82 Z" fill={color} />
    </svg>
  );
}
