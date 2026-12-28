import usePlate from '@horoscope/components/stage/use-plate';
import Strip from '../../../components/strip';
import Animal from '../../../components/animal';
import '@horoscope/styles/golden-age/banner/style.sass';
import './style.sass';

const GOLD = '#c9a24c';
const LIGHT_GOLD = '#e7c673';

/** The strip of the Golden Age style: the animal in a gold ring, the name in capitals and the text in italics inside the gold frame; the scores as stars on a long strip. */
function GoldenBanner({ animal, reading }) {
  const { w, h } = usePlate();
  return (
    <Strip
      animal={animal}
      reading={reading}
      stage="golden"
      p="goldb"
      cols={{
        art: 160, who: 300, side: 200, top: 700,
      }}
      variant="stars"
      nameClass="golden__name"
      nameMax={[44, 40]}
      nameWidth={0.78}
      textClass="golden__text"
      charWidth={[0.46, 0.52]}
      background={(
        <svg className="goldb__frame" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
          <rect x="4" y="4" width={w - 8} height={h - 8} rx="4" fill="none" stroke={GOLD} strokeWidth="1.6" />
          <rect x="9" y="9" width={w - 18} height={h - 18} rx="2" fill="none" stroke={GOLD} strokeWidth="0.7" opacity="0.7" />
        </svg>
      )}
      art={(view, className) => <Animal id={animal.id} className={className} idle stroke={LIGHT_GOLD} strokeWidth={2} ink="#fff3cf" label={view.name} />}
    />
  );
}

export default GoldenBanner;
