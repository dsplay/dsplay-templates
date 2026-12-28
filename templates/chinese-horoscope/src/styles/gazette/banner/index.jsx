import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { bannerText, fitLine, rem } from '@horoscope/lib/layout';
import Animal from '../../../components/animal';
import Notes from '../../../components/notes';
import { animalView } from '../../../lib/view';
import Seal from '../seal';
import '@horoscope/styles/gazette/banner/style.sass';
import './style.sass';
import { ElementMark, YearMark } from '../../../components/hanzi';

/** The strip of the Gazette style: a newspaper band, with the header line and its double rule, the ink drawing and red seal, the name, the text in the serif and the footer. */
function GazetteBanner({ animal, reading }) {
  const { t } = useTranslation();
  const plate = usePlate();
  const vertical = plate.kind === 'v-banner';
  const view = animalView(animal, t, 4);
  const withSide = vertical || plate.w >= 1500;
  const text = bannerText(plate, {
    left: 130 + 28 + 300 + 56, right: withSide ? 200 + 28 : 0, top: 720, height: 130,
  });

  return (
    <Stage className="gazette">
      <div className={`gazb gazb--${vertical ? 'v' : 'h'}`}>
        <div className="gazb__header">
          <span>{reading.title}</span>
          <span className="gazette__date gazb__date">{reading.detail}<YearMark year={reading.chineseYear} /></span>
        </div>
        <div className="gazb__row">
          <div className="gazb__art">
            <Animal id={animal.id} className="gazb__animal" idle stroke="#1c1a17" strokeWidth={2} label={view.name} seal={false} />
            <Seal id={animal.id} className="gazb__stamp" />
          </div>
          <div className="gazb__who">
            <h1 className="gazette__name gazb__name" style={{ fontSize: rem(fitLine({ text: view.name, width: vertical ? 208 : 300, max: vertical ? 56 : 54, min: 30, charWidth: 0.55 })) }}>{view.name}</h1>
            <div className="gazb__range">{view.born}</div>
            <div className="gazette__keyword gazb__keyword"><ElementMark element={animal.element} />{view.keyword ? `${view.elementName} · ${view.keyword}` : view.elementName}</div>
          </div>
          <div className="gazb__body">
            <FittedText text={view.text} width={text.w} height={text.h} max={text.max} min={text.min} charWidth={vertical ? 0.58 : 0.52} lineHeight={1.3} wholeWords className="gazette__text" />
          </div>
          {withSide && (
            <div className="gazb__side">
              <Meter label={t('Love')} value={animal.love} variant="ticks" />
              <Meter label={t('Work')} value={animal.work} variant="ticks" />
              <Meter label={t('Health')} value={animal.health} variant="ticks" />
            </div>
          )}
        </div>
        <div className="gazb__footer">
          <span>
            {animal.luckyNumber !== null && <>{t('Lucky number')} <b>{animal.luckyNumber}</b></>}
            {animal.luckyNumber !== null && view.colorName && ' · '}
            {view.colorName && <>{t('Colour')} <b>{view.colorName}</b></>}
          </span>
          <Notes className="gazette__disclaimer gazb__notice" short />
        </div>
      </div>
    </Stage>
  );
}

export default GazetteBanner;
