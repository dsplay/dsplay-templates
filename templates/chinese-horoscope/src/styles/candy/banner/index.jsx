import Strip from '../../../components/strip';
import { GRADIENT } from '../../../lib/animals';
import Animal from '../../../components/animal';
import '@horoscope/styles/candy/banner/style.sass';
import './style.sass';

/** The strip of the Candy style: the rounded blob with the animal, the name, the text on a soft white panel and the scores as pills. */
function CandyBanner({ animal, reading }) {
  return (
    <Strip
      animal={animal}
      reading={reading}
      stage={`candy candy--${animal.element}`}
      p="candyb"
      cols={{
        art: 150, who: 290, side: 210, top: 640,
      }}
      side={1400}
      meterClass="candy__pill"
      luckyClass="candy__pill candy__pill--fact"
      nameClass="candy__name"
      nameWidth={0.52}
      textClass="candy__text"
      panel
      art={(view, className) => (
        <span className="candyb__round">
          <Animal id={animal.id} className={className} idle stroke="#3a2f4d" strokeWidth={2.4} fill="#fff" label={view.name} tint={GRADIENT[animal.element][1]} />
        </span>
      )}
    />
  );
}

export default CandyBanner;
