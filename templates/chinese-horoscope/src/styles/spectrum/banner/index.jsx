import Strip from '../../../components/strip';
import { GRADIENT } from '../../../lib/animals';
import Animal from '../../../components/animal';
import '@horoscope/styles/spectrum/banner/style.sass';
import '../themes.sass';
import './style.sass';

/** The strip of the Spectrum style: a full-colour band by element with the animal, its name, the text in white and the scores as bars with the lucky number. */
function SpectrumBanner({ animal, reading }) {
  return (
    <Strip
      animal={animal}
      reading={reading}
      stage={`spectrum spectrum--${animal.element}`}
      p="specb"
      cols={{
        art: 160, who: 320, side: 220, top: 660,
      }}
      side={1400}
      variant="bar"
      nameClass="spectrum__name"
      nameMax={[64, 56]}
      nameWidth={0.62}
      textClass="spectrum__text"
      art={(view, className) => <Animal id={animal.id} className={className} idle stroke="#fff" strokeWidth={2.4} label={view.name} tint={GRADIENT[animal.element][1]} />}
    />
  );
}

export default SpectrumBanner;
