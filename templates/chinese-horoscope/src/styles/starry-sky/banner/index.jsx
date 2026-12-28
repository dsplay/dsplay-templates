import { useMemo } from 'react';
import usePlate from '@horoscope/components/stage/use-plate';
import { ACCENT } from '../../../lib/animals';
import Strip from '../../../components/strip';
import Twinkles from '../../../components/twinkles';
import Animal from '../../../components/animal';
import '@horoscope/styles/starry-sky/banner/style.sass';
import './style.sass';

/** The strip of the Starry Sky style: the animal in the element's colour, the name, the text, and on a long strip the scores as dots and the lucky number. */
function StarryBanner({ animal, reading }) {
  const plate = usePlate();
  const accent = ACCENT[animal.element];
  const field = useMemo(() => Array.from({ length: 50 }, (_, i) => ({
    x: Math.round(((i * 0.618034 + 0.17) % 1) * plate.w),
    y: Math.round(((i * 0.754878 + 0.31) % 1) * plate.h),
    r: 0.6 + (i % 4) * 0.35,
    o: 0.2 + (i % 5) * 0.12,
  })), [plate.w, plate.h]);

  return (
    <Strip
      animal={animal}
      reading={reading}
      stage="starry"
      p="starry-b"
      cols={{
        art: 160, who: 300, side: 170, top: 620,
      }}
      nameClass="starry__name"
      nameWidth={0.5}
      textClass="starry__text"
      art={(view, className) => <Animal id={animal.id} className={className} idle stroke={accent} strokeWidth={1.4} ink="#eef1fb" glow={accent} label={view.name} tint={accent} />}
      background={(
        <>
          <svg className="starry__field" viewBox={`0 0 ${plate.w} ${plate.h}`} aria-hidden="true">
            {field.map((star) => <circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill="#ffffff" opacity={star.o} />)}
          </svg>
          <Twinkles count={14} />
        </>
      )}
    />
  );
}

export default StarryBanner;
