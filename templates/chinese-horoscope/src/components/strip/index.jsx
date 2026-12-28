import { useTranslation } from 'react-i18next';
import Stage from '@horoscope/components/stage';
import usePlate from '@horoscope/components/stage/use-plate';
import Meter from '@horoscope/components/meter';
import FittedText from '@horoscope/components/fitted-text';
import { bannerText, fitLine, rem } from '@horoscope/lib/layout';
import { animalView, headingOf } from '../../lib/view';
import Notes from '../notes';
import { ElementMark, YearMark } from '../hanzi';
import './style.sass';

/**
 * The banner of a style (a 240 design px thick plate, see the western horoscope's lib/layout.js): the drawing, the name with the birth years, the text
 * with the notices, and on a long strip the scores. `p` is the class prefix of that style's banner stylesheet, `cols` the widths of its columns and
 * `side` the plate length from which the scores fit; `art` draws the animal, `background` what goes behind everything.
 */
function Strip({
  animal, reading, stage, p, cols, side = 1500, art, background, variant = 'dots', nameClass = '', textClass, charWidth = [0.58, 0.64], nameMax = [56, 50], nameWidth = 0.55, panel = false, metersClass = `${p}__meters`, meterClass = '', luckyClass = '',
}) {
  const { t } = useTranslation();
  const plate = usePlate();
  const vertical = plate.kind === 'v-banner';
  const view = animalView(animal, t, 4);
  const withSide = vertical || plate.w >= side;
  // a short strip (4:1) keeps the drawing, smaller, and gives the name a narrower column
  const compact = !vertical && plate.w < 1100;
  const widths = compact ? { art: 130, who: 230 } : cols;
  const text = bannerText(plate, {
    left: widths.art + 28 + widths.who + 28, right: withSide ? cols.side + 28 : 0, top: cols.top, height: 140,
  });
  const inset = panel ? 36 : 0;
  const fitted = (
    <FittedText text={view.text} width={text.w - inset} height={text.h - inset / 2} max={text.max} min={text.min} charWidth={charWidth[vertical ? 1 : 0]} lineHeight={1.3} wholeWords className={textClass} />
  );

  return (
    <Stage className={stage}>
      {background}
      <div className={`${p} ${p}--${vertical ? 'v' : 'h'} strip${compact ? ' strip--compact' : ''}`}>
        <div className="strip__label">{headingOf(reading)}<YearMark year={reading.chineseYear} /></div>
        <div className={`${p}__art strip__art`} style={vertical ? undefined : { width: rem(widths.art) }}>{art(view, 'strip__drawing')}</div>
        <div className={`${p}__who strip__who`} style={vertical ? undefined : { width: rem(widths.who) }}>
          <h1 className={`${nameClass} ${p}__name strip__name`} style={{ fontSize: rem(fitLine({ text: view.name, width: vertical ? 208 : widths.who, max: nameMax[vertical ? 1 : 0], min: 24, charWidth: nameWidth })) }}>{view.name}</h1>
          <div className={`${p}__range strip__born`}>{view.born}</div>
          <div className="strip__tags">
            <span className={`${p}__chip strip__chip`}><ElementMark element={animal.element} />{view.elementName}</span>
            {view.keyword && <span className={`${p}__chip strip__chip`}>{view.keyword}</span>}
          </div>
        </div>
        <div className={`${p}__body strip__body`}>
          {panel ? <div className={`${p}__panel`}>{fitted}</div> : fitted}
          <Notes className={`${p}__notice strip__notice`} short />
        </div>
        {withSide && (
          <div className={`${p}__side strip__side`} style={vertical ? undefined : { width: rem(cols.side) }}>
            <div className={metersClass}>
              <Meter label={t('Love')} value={animal.love} variant={variant} className={meterClass} />
              <Meter label={t('Work')} value={animal.work} variant={variant} className={meterClass} />
              <Meter label={t('Health')} value={animal.health} variant={variant} className={meterClass} />
              {animal.luckyNumber !== null && <div className={`${p}__lucky strip__lucky ${luckyClass}`}>{t('Lucky no.')} <b>{animal.luckyNumber}</b></div>}
            </div>
          </div>
        )}
      </div>
    </Stage>
  );
}

export default Strip;
