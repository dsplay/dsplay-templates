// The glyphs of the template: the X mark, a heart (likes), the repost arrows and the play triangle. Plain SVG, one color, no animation.

const X_PATH = 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z';

export function XMark({ color, label }) {
  return (
    <svg className="icon-x" viewBox="0 0 24 24" role="img" aria-label={label}>
      <path d={X_PATH} fill={color} />
    </svg>
  );
}

export function Heart({ color }) {
  return (
    <svg className="icon-metric" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21C5.5 16.7 2.2 13.2 2.2 9.2 2.2 6.4 4.3 4.3 7 4.3c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 2.7 0 4.8 2.1 4.8 4.9 0 4-3.3 7.5-9.8 11.8z"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Repost({ color }) {
  return (
    <svg className="icon-metric" viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 2l4 4-4 4" />
        <path d="M3 11V9a3 3 0 0 1 3-3h15" />
        <path d="M7 22l-4-4 4-4" />
        <path d="M21 13v2a3 3 0 0 1-3 3H3" />
      </g>
    </svg>
  );
}

export function Play({ color }) {
  return (
    <svg className="icon-play" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="7,4 20,12 7,20" fill={color} />
    </svg>
  );
}
