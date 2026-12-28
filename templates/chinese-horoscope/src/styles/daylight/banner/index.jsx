import { GRADIENT } from '../../../lib/animals';
import Strip from '../../../components/strip';
import Animal from '../../../components/animal';
import '@horoscope/styles/daylight/banner/style.sass';
import './style.sass';

/** The strip of the Daylight style: the gradient tile of the animal, its name in the serif, the text, and in a card the scores and the lucky number. */
function DaylightBanner({ animal, reading }) {
  const [from, to] = GRADIENT[animal.element];
  return (
    <Strip
      animal={animal}
      reading={reading}
      stage="daylight"
      p="dayb"
      cols={{
        art: 150, who: 300, side: 230, top: 620,
      }}
      side={1400}
      metersClass="dayb__card"
      nameClass="daylight__name"
      textClass="daylight__text"
      art={(view) => (
        <span className="dayb__tile" style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}>
          <Animal id={animal.id} className="dayb__animal" idle stroke="#fff" strokeWidth={2.6} label={view.name} tint={GRADIENT[animal.element][1]} />
        </span>
      )}
    />
  );
}

export default DaylightBanner;
