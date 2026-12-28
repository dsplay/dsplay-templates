import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import Twinkles from '../../components/twinkles';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView, headingOf } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/golden-age/fonts.sass';
import '@horoscope/styles/golden-age/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Cinzel', weight: 500 }, { family: 'Cinzel', weight: 700 }, { family: 'Cormorant Garamond', weight: 500 }, { family: 'Inter', weight: 500 }];

const GOLD = '#c9a24c';
const LIGHT_GOLD = '#e7c673';

const BOX = {
  landscape: { text: { w: 660, h: 200 }, name: 660, nameMax: 88, max: 34, min: 14 },
  portrait: { text: { w: 540, h: 260 }, name: 540, nameMax: 76, max: 40, min: 15 },
  square: { text: { w: 740, h: 150 }, name: 700, nameMax: 62, max: 30, min: 13 },
};

/** The double gold frame with corner brackets and a diamond top and bottom, as static SVG sized to the plate. */
function Frame({ w, h }) {
  const cx = w / 2;
  return (
    <svg className="golden__frame" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <rect x="26" y="26" width={w - 52} height={h - 52} rx="6" fill="none" stroke={GOLD} strokeWidth="2" />
      <rect x="38" y="38" width={w - 76} height={h - 76} rx="3" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.7" />
      <g stroke={GOLD} strokeWidth="2" fill="none">
        <path d={`M26 86 V26 H86`} />
        <path d={`M${w - 26} 86 V26 H${w - 86}`} />
        <path d={`M26 ${h - 86} V${h - 26} H86`} />
        <path d={`M${w - 26} ${h - 86} V${h - 26} H${w - 86}`} />
      </g>
      <g fill={GOLD}>
        <path d={`M${cx} 30 l8 8 -8 8 -8 -8z`} />
        <path d={`M${cx} ${h - 46} l8 8 -8 8 -8 -8z`} />
      </g>
    </svg>
  );
}

/** One animal inside a gold art deco frame: its drawing in a gold ring, the name in capitals, the text in italics and the scores as stars. */
function GoldenAge({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const plate = usePlate();
  const { kind } = plate;
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const box = BOX[kind];

  return (
    <Stage className="golden">
      <Frame w={plate.w} h={plate.h} />
      <Twinkles color="#f1d68a" />
      <div className="golden__kicker">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
      <div className="golden__ring">
        <span className="golden__circles idle-ring"><svg viewBox="0 0 360 360" aria-hidden="true">
          <circle cx="180" cy="180" r="170" fill="none" stroke={GOLD} strokeWidth="2" />
          <circle cx="180" cy="180" r="158" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="2 7" opacity="0.8" />
        </svg></span>
        <Animal id={animal.id} className="golden__animal" idle stroke={LIGHT_GOLD} strokeWidth={1.3} ink="#fff3cf" glow={GOLD} label={view.name} />
      </div>
      <div className="golden__info">
        <div className="golden__head"><span className="golden__range">{view.born}</span></div>
        <h1 className="golden__name" style={{ fontSize: rem(fitLine({ text: view.name.toUpperCase(), width: box.name, max: box.nameMax, min: 36, charWidth: 0.78 })) }}>{view.name}</h1>
        <div className="golden__keyword"><ElementMark element={animal.element} />{view.keyword ? `${view.elementLine} · ${view.keyword}` : view.elementLine}</div>
        <div className="golden__rule" />
        <div className="golden__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.44} lineHeight={1.34} className="golden__text" />
        </div>
      </div>
      <div className="golden__scores">
        <Meter label={t('Love')} value={animal.love} variant="stars" />
        <Meter label={t('Work')} value={animal.work} variant="stars" />
        <Meter label={t('Health')} value={animal.health} variant="stars" />
        {animal.luckyNumber !== null && <div className="golden__lucky">{t('Lucky no.')} <b>{animal.luckyNumber}</b></div>}
        {view.colorName && <div className="golden__lucky">{t('Colour')} <b>{view.colorName}</b></div>}
        {view.matchName && <div className="golden__lucky">{t('Matches with')} <b>{view.matchName}</b></div>}
      </div>
      <Notes className="golden__disclaimer" />
    </Stage>
  );
}

export default GoldenAge;
