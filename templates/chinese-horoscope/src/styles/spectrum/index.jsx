import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import { GRADIENT } from '../../lib/animals';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView, headingOf } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/spectrum/fonts.sass';
import '@horoscope/styles/spectrum/style.sass';
import './themes.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Poppins', weight: 600 }, { family: 'Poppins', weight: 700 }, { family: 'Poppins', weight: 800 }];

const BOX = {
  landscape: { text: { w: 760, h: 210 }, name: 760, nameMax: 128, max: 33, min: 14 },
  portrait: { text: { w: 616, h: 250 }, name: 616, nameMax: 112, max: 36, min: 15 },
  square: { text: { w: 756, h: 150 }, name: 540, nameMax: 96, max: 30, min: 13 },
};

/** One animal, big and bold, on a full colour screen that follows its element: a huge name, the drawing beside it, the text and the scores as bars. */
function Spectrum({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const { kind } = usePlate();
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const box = BOX[kind];

  return (
    <Stage className={`spectrum spectrum--${animal.element}`}>
      <Animal id={animal.id} className="spectrum__watermark" idle stroke="#fff" strokeWidth={1} />
      <Animal id={animal.id} className="spectrum__animal" idle stroke="#fff" strokeWidth={2} label={view.name} tint={GRADIENT[animal.element][1]} />
      <div className="spectrum__content">
        <div className="spectrum__kicker">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
        <h1 className="spectrum__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 44, charWidth: 0.62 })) }}>{view.name}</h1>
        <div className="spectrum__born">{view.born}</div>
        <div className="spectrum__meta">
          <span><ElementMark element={animal.element} />{view.elementLine}</span>
          {view.keyword && <span className="spectrum__chip">{view.keyword}</span>}
        </div>
        <div className="spectrum__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.56} lineHeight={1.36} className="spectrum__text" />
        </div>
        <div className="spectrum__facts">
          {view.colorName && <span>{t('Colour')} <i className="spectrum__swatch" style={{ backgroundColor: view.colorHex }} /><b>{view.colorName}</b></span>}
          {view.matchName && <span>{t('Matches with')} <b>{view.matchName}</b></span>}
        </div>
        <div className="spectrum__bars">
          <Meter label={t('Love')} value={animal.love} variant="bar" />
          <Meter label={t('Work')} value={animal.work} variant="bar" />
          <Meter label={t('Health')} value={animal.health} variant="bar" />
          {animal.luckyNumber !== null && <div className="spectrum__lucky"><div className="spectrum__lucky-label">{t('Lucky no.')}</div><div className="spectrum__number">{animal.luckyNumber}</div></div>}
        </div>
      </div>
      <Notes className="spectrum__disclaimer" />
    </Stage>
  );
}

export default Spectrum;
