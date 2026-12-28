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
import '@horoscope/styles/candy/fonts.sass';
import '@horoscope/styles/candy/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Nunito', weight: 700 }, { family: 'Nunito', weight: 800 }, { family: 'Fredoka', weight: 700 }];

const BOX = {
  landscape: { text: { w: 676, h: 190 }, name: 676, nameMax: 96, max: 33, min: 14 },
  portrait: { text: { w: 616, h: 235 }, name: 616, nameMax: 96, max: 38, min: 15 },
  square: { text: { w: 760, h: 140 }, name: 760, nameMax: 72, max: 30, min: 13 },
};

const INK = '#3a2f4d';

/** One animal in soft pastels (the colour follows its element): a rounded blob with a big friendly face, the text and the scores as pills. */
function Candy({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const { kind } = usePlate();
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const box = BOX[kind];

  return (
    <Stage className={`candy candy--${animal.element}`}>
      <svg className="candy__bubbles" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="1180" cy="90" r="150" fill="#fff" opacity="0.35" />
        <circle cx="90" cy="650" r="110" fill="#fff" opacity="0.3" />
        <circle cx="1010" cy="640" r="46" fill="#fff" opacity="0.4" />
      </svg>
      {[0, 1, 2, 3].map((i) => <i key={i} className={`candy__float candy__float--${i}`} />)}
      <div className="candy__art">
        <svg className="candy__blob" viewBox="0 0 420 420" aria-hidden="true">
          <path className="candy__blob-back" d="M210 12c88 0 188 62 192 168 4 112-86 232-196 228C108 404 14 320 18 206 22 104 118 12 210 12z" />
          <path d="M210 40c70 0 150 50 154 134 3 90-70 188-156 185C130 356 52 288 56 204 60 122 138 40 210 40z" fill="#fff" opacity="0.45" />
        </svg>
        <Animal id={animal.id} className="candy__animal" idle stroke={INK} strokeWidth={2} fill="#fff" label={view.name} tint={GRADIENT[animal.element][1]} />
      </div>
      <div className="candy__info">
        <div className="candy__tag">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
        <h1 className="candy__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 40, charWidth: 0.52 })) }}>{view.name}</h1>
        <div className="candy__born">{view.born}</div>
        <div className="candy__meta">
          <span className="candy__element"><ElementMark element={animal.element} />{view.elementLine}</span>
          {view.keyword && <span className="candy__chip">{view.keyword}</span>}
        </div>
        <div className="candy__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.52} lineHeight={1.38} className="candy__text" />
        </div>
        <div className="candy__pills">
          <Meter label={t('Love')} value={animal.love} className="candy__pill" />
          <Meter label={t('Work')} value={animal.work} className="candy__pill" />
          <Meter label={t('Health')} value={animal.health} className="candy__pill" />
          {animal.luckyNumber !== null && <span className="candy__pill candy__pill--fact">{t('Lucky no.')} <b>{animal.luckyNumber}</b></span>}
          {view.colorName && <span className="candy__pill candy__pill--fact"><i className="candy__swatch" style={{ backgroundColor: view.colorHex }} />{view.colorName}</span>}
          {view.matchName && <span className="candy__pill candy__pill--fact">{t('Matches with')} <b>{view.matchName}</b></span>}
        </div>
      </div>
      <Notes className="candy__disclaimer" />
    </Stage>
  );
}

export default Candy;
