import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import { ACCENT, ANIMAL_IDS, FIXED_ELEMENT } from '../../lib/animals';
import Twinkles from '../../components/twinkles';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView, headingOf } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/starry-sky/fonts.sass';
import '@horoscope/styles/starry-sky/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Cormorant Garamond', weight: 700 }, { family: 'Inter', weight: 500 }, { family: 'Inter', weight: 600 }];

// The box each part of a layout gets, in design px: the width of the name and the box of the text
const BOX = {
  landscape: { name: 580, text: { w: 580, h: 215 }, max: 29, min: 13, nameMax: 96 },
  portrait: { name: 616, text: { w: 616, h: 255 }, max: 32, min: 14, nameMax: 100 },
  square: { name: 800, text: { w: 800, h: 130 }, max: 27, min: 13, nameMax: 76 },
};

/** One animal on a night sky: its drawing in the element's colour with stars on it, the name big, the birth years, the text, the scores and the lucky facts. */
function StarryPlate({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const plate = usePlate();
  const { kind } = plate;
  const view = animalView(animal, t);
  const accent = ACCENT[animal.element];
  const box = BOX[kind];

  // the field of faint stars behind everything, fixed for a given plate
  const field = useMemo(() => Array.from({ length: 70 }, (_, i) => ({
    x: Math.round(((i * 0.618034 + 0.17) % 1) * plate.w),
    y: Math.round(((i * 0.754878 + 0.31) % 1) * plate.h),
    r: 0.6 + (i % 4) * 0.35,
    o: 0.2 + (i % 5) * 0.12,
  })), [plate.w, plate.h]);

  const kicker = <div className="starry__kicker"><span className="starry__rule" style={{ backgroundColor: accent }} />{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>;

  return (
    <Stage className="starry">
      <svg className="starry__field" viewBox={`0 0 ${plate.w} ${plate.h}`} aria-hidden="true">
        {field.map((star) => <circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill="#ffffff" opacity={star.o} />)}
      </svg>
      <Twinkles count={24} />

      {kind !== 'landscape' && kicker}
      <div className="starry__art">
        <span className="starry__halo idle-breathe" style={{ borderColor: accent }} />
        <Animal id={animal.id} className="starry__animal" idle stroke={accent} strokeWidth={0.9} ink="#eef1fb" glow={accent} stars="#ffffff" label={view.name} tint={accent} />
      </div>

      <div className="starry__info">
        {kind === 'landscape' && kicker}
        <h1 className="starry__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 40, charWidth: 0.5 })) }}>{view.name}</h1>
        <div className="starry__born">{view.born}</div>
        <div className="starry__meta">
          <span><ElementMark element={animal.element} tint={accent} />{view.elementLine}</span>
          {view.keyword && <span className="starry__chip" style={{ color: accent, borderColor: accent }}>{view.keyword}</span>}
        </div>
        <div className="starry__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} lineHeight={1.4} charWidth={0.5} className="starry__text" />
        </div>
        <div className="starry__meters">
          <Meter label={t('Love')} value={animal.love} />
          <Meter label={t('Work')} value={animal.work} />
          <Meter label={t('Health')} value={animal.health} />
        </div>
        <div className="starry__facts">
          {animal.luckyNumber !== null && <span>{t('Lucky number')} <b>{animal.luckyNumber}</b></span>}
          {view.colorName && <span>{t('Colour')} <i className="starry__swatch" style={{ backgroundColor: view.colorHex }} /><b>{view.colorName}</b></span>}
          {view.matchName && (
            <span>
              {t('Matches with')}
              <Animal id={animal.compatible} className="starry__match" stroke={ACCENT[FIXED_ELEMENT[animal.compatible]]} strokeWidth={5} />
              <b>{view.matchName}</b>
            </span>
          )}
        </div>
        {kind === 'portrait' && (
          <div className="starry__strip">
            {ANIMAL_IDS.map((id) => <Animal key={id} id={id} className="starry__strip-animal" stroke={id === animal.id ? accent : 'rgba(255,255,255,0.3)'} strokeWidth={4.5} />)}
          </div>
        )}
      </div>
      <Notes className="starry__disclaimer" />
    </Stage>
  );
}

/** The strip formats get their own design (`./banner`); the others one plate. */
function StarrySky(props) {
  const { kind } = usePlate();
  const { animals: [animal], reading } = props;
  return isBanner(kind) ? <Banner animal={animal} reading={reading} /> : <StarryPlate {...props} />;
}

export default StarrySky;
