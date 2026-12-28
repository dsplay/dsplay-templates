import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import { ANIMAL_IDS, FIXED_ELEMENT, GRADIENT } from '../../lib/animals';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView, headingOf } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/daylight/fonts.sass';
import '@horoscope/styles/daylight/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Fraunces', weight: 700 }, { family: 'Inter', weight: 500 }, { family: 'Inter', weight: 600 }];

const tileStyle = (element) => ({ background: `linear-gradient(145deg, ${GRADIENT[element][0]}, ${GRADIENT[element][1]})` });

const BOX = {
  landscape: { text: { w: 639, h: 265 }, name: 460, nameMax: 78, max: 30, min: 13 },
  portrait: { text: { w: 616, h: 310 }, name: 440, nameMax: 72, max: 36, min: 14 },
  square: { text: { w: 449, h: 340 }, name: 320, nameMax: 58, max: 28, min: 12 },
};

/** One animal on a warm light screen: a gradient tile with its drawing, the scores in a card and the twelve animals as tiles with the current one ringed. */
function Daylight({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const { kind } = usePlate();
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const accent = GRADIENT[animal.element][1];
  const box = BOX[kind];

  return (
    <Stage className="daylight">
      <div className="daylight__main">
        <div className="daylight__kicker">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
        <div className="daylight__hero">
          <span className="daylight__tile" style={tileStyle(animal.element)}><Animal id={animal.id} className="daylight__animal" idle stroke="#fff" strokeWidth={2.4} label={view.name} tint={GRADIENT[animal.element][1]} /></span>
          <div className="daylight__who">
            <h1 className="daylight__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 36, charWidth: 0.55 })) }}>{view.name}</h1>
            <div className="daylight__range">{view.born}</div>
          </div>
        </div>
        <div className="daylight__chips">
          <span className="daylight__chip daylight__chip--element" style={{ color: accent, borderColor: accent }}><ElementMark element={animal.element} />{view.elementLine}</span>
          {view.keyword && <span className="daylight__chip" style={{ backgroundColor: accent }}>{view.keyword}</span>}
        </div>
        <div className="daylight__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.54} className="daylight__text" />
        </div>
        <div className="daylight__facts">
          {animal.luckyNumber !== null && <span>{t('Lucky number')} <b className="daylight__number">{animal.luckyNumber}</b></span>}
          {view.colorName && <span>{t('Colour')} <i className="daylight__swatch" style={{ backgroundColor: view.colorHex }} /><b>{view.colorName}</b></span>}
          {view.matchName && <span>{t('Matches with')} <b>{view.matchName}</b></span>}
        </div>
      </div>
      <div className="daylight__side">
        <div className="daylight__card">
          <Meter label={t('Love')} value={animal.love} />
          <Meter label={t('Work')} value={animal.work} />
          <Meter label={t('Health')} value={animal.health} />
        </div>
        <div className="daylight__caption">{t('The twelve animals')}</div>
        <div className="daylight__tiles">
          {ANIMAL_IDS.map((id) => (
            <span key={id} className="daylight__cell">
              <span className={`daylight__mini${id === animal.id ? ' is-current' : ''}`} style={tileStyle(FIXED_ELEMENT[id])}>
                <Animal id={id} className="daylight__mini-animal" stroke="#fff" strokeWidth={4.5} />
              </span>
            </span>
          ))}
        </div>
      </div>
      <Notes className="daylight__disclaimer" />
    </Stage>
  );
}

export default Daylight;
