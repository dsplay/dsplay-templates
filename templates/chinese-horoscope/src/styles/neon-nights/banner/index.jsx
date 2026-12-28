import usePlate from '@horoscope/components/stage/use-plate';
import Grid from '@horoscope/styles/neon-nights/grid';
import { ACCENT } from '../../../lib/animals';
import Strip from '../../../components/strip';
import Animal from '../../../components/animal';
import '@horoscope/styles/neon-nights/banner/style.sass';
import '../themes.sass';
import './style.sass';

/** The strip of the Neon Nights style: the grid floor under a glowing name, the animal in neon, the text, and the scores as light bars with the lucky number. */
function NeonBanner({ animal, reading }) {
  const { w, h } = usePlate();
  const neon = ACCENT[animal.element];
  return (
    <Strip
      animal={animal}
      reading={reading}
      stage={`neon neon--${animal.element}`}
      p="neonb"
      cols={{
        art: 160, who: 300, side: 200, top: 680,
      }}
      variant="cells"
      nameClass="neon__name"
      nameMax={[44, 40]}
      nameWidth={0.8}
      textClass="neon__text"
      charWidth={[0.6, 0.66]}
      background={<Grid w={w} h={h} />}
      art={(view, className) => <Animal id={animal.id} className={className} idle stroke={neon} strokeWidth={2} ink="#fff" glow={neon} label={view.name} tint={neon} />}
    />
  );
}

export default NeonBanner;
