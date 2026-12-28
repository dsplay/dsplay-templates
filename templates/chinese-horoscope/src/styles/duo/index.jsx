import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import { ACCENT } from '../../lib/animals';
import Twinkles from '../../components/twinkles';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/duo/fonts.sass';
import '@horoscope/styles/duo/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 2;
export const FONTS = [{ family: 'Cormorant Garamond', weight: 700 }, { family: 'Inter', weight: 500 }, { family: 'Inter', weight: 600 }];

// text box of a card and the width of its name, in design px
const BOX = {
  landscape: { text: { w: 506, h: 225 }, name: 330, nameMax: 62, max: 23, min: 12 },
  portrait: { text: { w: 584, h: 250 }, name: 400, nameMax: 62, max: 30, min: 13 },
  square: { text: { w: 330, h: 300 }, name: 300, nameMax: 52, max: 26, min: 11 },
};

function Card({ animal, kind }) {
  const { t } = useTranslation();
  const view = animalView(animal, t);
  const accent = ACCENT[animal.element];
  const box = BOX[kind];
  return (
    <section className="duo__card">
      <Animal id={animal.id} className="duo__animal" idle stroke={accent} strokeWidth={1.3} ink="#eef1fb" glow={accent} label={view.name} tint={accent} />
      <div className="duo__head">
        <span className="duo__range"><ElementMark element={animal.element} tint={accent} />{view.elementLine}</span>
      </div>
      <h2 className="duo__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 30, charWidth: 0.5 })) }}>{view.name}</h2>
      <div className="duo__born">{view.born}</div>
      {view.keyword && <div className="duo__chip" style={{ color: accent, borderColor: accent }}>{view.keyword}</div>}
      <div className="duo__body">
        <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.5} className="duo__text" />
      </div>
      <div className="duo__meters">
        <Meter label={t('Love')} value={animal.love} />
        <Meter label={t('Work')} value={animal.work} />
        <Meter label={t('Health')} value={animal.health} />
      </div>
    </section>
  );
}

/** Two animals a screen, side by side (one above the other on a portrait screen), with a marker of which of the six screens this is. */
function Duo({
  animals, reading, screen, screens,
}) {
  const { t } = useTranslation();
  const { kind } = usePlate();
  if (isBanner(kind)) return <Banner animals={animals} reading={reading} screen={screen} screens={screens} />;
  return (
    <Stage className="duo">
      <Twinkles />
      <div className="duo__top">
        <div className="duo__title"><span>{reading.title}</span><span className="duo__date">{reading.detail}</span><YearMark year={reading.chineseYear} /></div>
        <div className="duo__pages" role="img" aria-label={t('Screen {{current}} of {{total}}', { current: screen + 1, total: screens })}>
          {Array.from({ length: screens }, (_, i) => <span key={i} className={`duo__page${i === screen ? ' is-current' : ''}`} />)}
        </div>
      </div>
      <div className="duo__cards">
        {animals.map((animal) => <Card key={animal.id} animal={animal} kind={kind} />)}
      </div>
      <Notes className="duo__disclaimer" />
    </Stage>
  );
}

export default Duo;
