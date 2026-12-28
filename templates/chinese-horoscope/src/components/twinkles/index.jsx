/**
 * Faint stars that come and go over a night sky: HTML dots (the old WebViews cannot animate SVG), with the twinkle of the western horoscope's
 * styles/_idle.sass. Decoration only: at rest they are not there.
 */
function Twinkles({ count = 16, color = '#ffffff' }) {
  return Array.from({ length: count }, (_, i) => (
    <i
      key={i}
      className={`idle-star idle-star--${i % 4} twinkle`}
      style={{
        left: `${((i * 0.618034 + 0.07) % 1) * 100}%`, top: `${((i * 0.754878 + 0.13) % 1) * 100}%`, backgroundColor: color,
      }}
    />
  ));
}

export default Twinkles;
