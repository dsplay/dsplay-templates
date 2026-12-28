import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, rem } from '@horoscope/lib/layout';
import Animal from '../../../components/animal';
import Notes from '../../../components/notes';
import { ACCENT } from '../../../lib/animals';
import { animalView, headingOf } from '../../../lib/view';
import '@horoscope/styles/duo/banner/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../../components/hanzi';

function Card({ animal, plate }) {
  const { t } = useTranslation();
  const vertical = plate.kind === 'v-banner';
  const view = animalView(animal, t, 3);
  const accent = ACCENT[animal.element];
  const box = vertical
    ? { w: plate.w - 32 - 28, h: (plate.h - 32 - 130 - 14) / 2 - 150 }
    : { w: (plate.w - 48 - 24) / 2 - 36 - 164, h: 140 };
  return (
    <section className="duob__card">
      <div className="duob__who">
        <Animal id={animal.id} className="duob__animal" idle stroke={accent} strokeWidth={3} ink="#eef1fb" label={view.name} tint={accent} />
        <div className="duob__id">
          <h2 className="duo__name duob__name" style={{ fontSize: rem(fitLine({ text: view.name, width: vertical ? 120 : 130, max: vertical ? 40 : 40, min: 22, charWidth: 0.5 })) }}>{view.name}</h2>
          <span className="duo__range duob__range"><ElementMark element={animal.element} tint={accent} />{view.elementName}</span>
          <span className="duob__born">{view.born}</span>
        </div>
      </div>
      <div className="duob__body">
        <FittedText text={view.text} width={box.w} height={box.h} max={vertical ? 28 : 30} min={9} charWidth={vertical ? 0.64 : 0.58} lineHeight={1.3} wholeWords className="duo__text" />
      </div>
    </section>
  );
}

/** The strip of the Duo style: the two animals side by side (one above the other on a vertical strip); the reading, the notices and the screen dots at the foot. */
function DuoBanner({
  animals, reading, screen, screens,
}) {
  const { t } = useTranslation();
  const plate = usePlate();
  return (
    <Stage className="duo">
      <div className={`duob duob--${plate.kind === 'v-banner' ? 'v' : 'h'}`}>
        <div className="duob__cards">
          {animals.map((animal) => <Card key={animal.id} animal={animal} plate={plate} />)}
        </div>
        <div className="duob__foot">
          <div className="duob__texts">
            <div className="duob__reading">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
            <Notes className="duob__notice" short />
          </div>
          <span className="duo__pages" role="img" aria-label={t('Screen {{current}} of {{total}}', { current: screen + 1, total: screens })}>
            {Array.from({ length: screens }, (_, i) => <span key={i} className={`duo__page${i === screen ? ' is-current' : ''}`} />)}
          </span>
        </div>
      </div>
    </Stage>
  );
}

export default DuoBanner;
