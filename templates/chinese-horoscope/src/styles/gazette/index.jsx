import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import { ANIMAL_IDS } from '../../lib/animals';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/gazette/fonts.sass';
import '@horoscope/styles/gazette/style.sass';
import Seal from './seal';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Playfair Display', weight: 500 }, { family: 'Playfair Display', weight: 700 }, { family: 'Inter', weight: 600 }];

const INK = '#1c1a17';

const BOX = {
  landscape: { text: { w: 676, h: 215 }, name: 676, nameMax: 104, max: 35, min: 14 },
  portrait: { text: { w: 616, h: 300 }, name: 616, nameMax: 100, max: 36, min: 15 },
  square: { text: { w: 740, h: 150 }, name: 740, nameMax: 72, max: 30, min: 13 },
};

/** The rules of a newspaper page, as static SVG: a thick and a thin line under the header, one above the footer and, in landscape, the column rule. */
function Rules({ w, h, landscape }) {
  return (
    <svg className="gazette__rules" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <line x1="56" y1="92" x2={w - 56} y2="92" stroke={INK} strokeWidth="2" />
      <line x1="56" y1="98" x2={w - 56} y2="98" stroke={INK} strokeWidth="0.8" />
      <line x1="56" y1={h - 70} x2={w - 56} y2={h - 70} stroke={INK} strokeWidth="0.8" />
      {landscape && <line x1="500" y1="130" x2="500" y2="620" stroke={INK} strokeWidth="0.8" />}
    </svg>
  );
}

/** One animal as a newspaper page: serif type on paper, a big ink drawing with a red seal and the scores as rules. */
function Gazette({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const plate = usePlate();
  const { kind } = plate;
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const box = BOX[kind];
  const number = String(ANIMAL_IDS.indexOf(animal.id) + 1).padStart(2, '0');

  return (
    <Stage className="gazette">
      <Rules w={plate.w} h={plate.h} landscape={kind === 'landscape'} />
      <div className="gazette__header">
        <span className="gazette__section">{reading.title}</span>
        <span className="gazette__date">{reading.detail}<YearMark year={reading.chineseYear} /></span>
        <span className="gazette__section">{`${number} / 12`}</span>
      </div>
      <div className="gazette__art">
        <Animal id={animal.id} className="gazette__animal" idle stroke={INK} strokeWidth={1.3} label={view.name} seal={false} />
        <Seal id={animal.id} className="gazette__stamp" />
      </div>
      <div className="gazette__info">
        <h1 className="gazette__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 40, charWidth: 0.55 })) }}>{view.name}</h1>
        <div className="gazette__born">{`${view.born} · `}<ElementMark element={animal.element} />{view.elementLine}</div>
        {view.keyword && <div className="gazette__meta"><span className="gazette__keyword">{view.keyword}</span></div>}
        <div className="gazette__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.5} lineHeight={1.36} className="gazette__text" />
        </div>
        <div className="gazette__rulers">
          <Meter label={t('Love')} value={animal.love} variant="ticks" />
          <Meter label={t('Work')} value={animal.work} variant="ticks" />
          <Meter label={t('Health')} value={animal.health} variant="ticks" />
        </div>
      </div>
      <div className="gazette__footer">
        <span className="gazette__lucky">
          {animal.luckyNumber !== null && <span>{t('Lucky number')} <b>{animal.luckyNumber}</b></span>}
          {view.colorName && <span>{t('Colour')} <b>{view.colorName}</b></span>}
          {view.matchName && <span>{t('Matches with')} <b>{view.matchName}</b></span>}
        </span>
        <Notes className="gazette__disclaimer" />
      </div>
    </Stage>
  );
}

export default Gazette;
