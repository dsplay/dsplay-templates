import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { fitLine, isBanner, rem } from '@horoscope/lib/layout';
import Grid from '@horoscope/styles/neon-nights/grid';
import { ACCENT } from '../../lib/animals';
import Animal from '../../components/animal';
import Notes from '../../components/notes';
import { animalView, headingOf } from '../../lib/view';
import Banner from './banner';
import '@horoscope/styles/neon-nights/fonts.sass';
import '@horoscope/styles/neon-nights/style.sass';
import './themes.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../components/hanzi';

export const PER_SCREEN = 1;
export const FONTS = [{ family: 'Orbitron', weight: 600 }, { family: 'Orbitron', weight: 800 }, { family: 'Space Grotesk', weight: 500 }];

const BOX = {
  landscape: { text: { w: 650, h: 250 }, name: 650, nameMax: 90, max: 30, min: 13 },
  portrait: { text: { w: 600, h: 255 }, name: 600, nameMax: 82, max: 32, min: 14 },
  square: { text: { w: 740, h: 130 }, name: 740, nameMax: 62, max: 26, min: 12 },
};

/** One animal in neon on a synthwave night: a glowing name, the drawing inside a pink ring, the scores as light bars. */
function NeonNights({ animals: [animal], reading }) {
  const { t } = useTranslation();
  const plate = usePlate();
  const { kind } = plate;
  if (isBanner(kind)) return <Banner animal={animal} reading={reading} />;
  const view = animalView(animal, t);
  const neon = ACCENT[animal.element];
  const box = BOX[kind];

  return (
    <Stage className={`neon neon--${animal.element}`}>
      <Grid w={plate.w} h={plate.h} />
      <div className="neon__art">
        <span className="neon__ring idle-breathe"><svg viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="190" fill="none" stroke="#ff2fb3" strokeWidth="2" opacity="0.5" />
          <circle cx="200" cy="200" r="150" fill="#ff2fb3" opacity="0.08" />
        </svg></span>
        <Animal id={animal.id} className="neon__animal" idle stroke={neon} strokeWidth={1.6} ink="#fff" glow={neon} label={view.name} tint={neon} />
      </div>
      <div className="neon__info">
        <div className="neon__kicker"><span className="neon__square" />{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
        <h1 className="neon__name" style={{ fontSize: rem(fitLine({ text: view.name, width: box.name, max: box.nameMax, min: 36, charWidth: 0.8 })) }}>{view.name}</h1>
        <div className="neon__born">{view.born}</div>
        <div className="neon__meta">
          <span><ElementMark element={animal.element} tint={neon} />{view.elementLine}</span>
          {view.keyword && <span className="neon__chip">{view.keyword}</span>}
        </div>
        <div className="neon__body">
          <FittedText text={view.text} width={box.text.w} height={box.text.h} max={box.max} min={box.min} charWidth={0.52} className="neon__text" />
        </div>
      </div>
      <div className="neon__bars">
        <Meter label={t('Love')} value={animal.love} variant="cells" />
        <Meter label={t('Work')} value={animal.work} variant="cells" />
        <Meter label={t('Health')} value={animal.health} variant="cells" />
      </div>
      <div className="neon__lucky">
        {animal.luckyNumber !== null && <div>{t('Lucky no.')}<div className="neon__number">{animal.luckyNumber}</div></div>}
        <div className="neon__facts">
          {view.colorName && <span>{t('Colour')} <b>{view.colorName}</b></span>}
          {view.matchName && <span>{t('Matches with')} <b>{view.matchName}</b></span>}
        </div>
      </div>
      <Notes className="neon__disclaimer" />
    </Stage>
  );
}

export default NeonNights;
