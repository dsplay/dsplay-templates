import { useTranslation } from 'react-i18next';
import {
  bodyMaxOf, box, fitFont, stageOf,
} from '../../lib/layout';
import { dayLabel, lngOf } from '../../lib/model';
import { at, Block, Phase } from './block';
import Frame from './frame';

/** The facts of the day, one after the other, each with its year, and the credit of the source (required by its licence). */
function Board({
  day, time, width, height,
}) {
  const { t, i18n } = useTranslation();
  const stage = stageOf(width, height);
  const { body, kind } = stage;
  const max = bodyMaxOf(stage);
  const short = Math.min(stage.width, stage.height);
  const credit = t('Source: Wikipedia · CC BY-SA 4.0');
  const frame = {
    stage, width, height, time, title: t('On this day'), chip: dayLabel(day.date, lngOf(i18n.language)),
  };
  const slot = Math.round(time / day.facts.length);
  const timed = (i, children) => (
    <Phase key={day.facts[i].year + day.facts[i].text} from={i ? slot * i : undefined} until={i < day.facts.length - 1 ? slot * (i + 1) : undefined}>{children}</Phase>
  );

  if (kind === 'strip') {
    const size = Math.max(9, Math.min(stage.height * 0.13, 22));
    const creditWidth = size * credit.length * 0.62;
    const area = box(body.x, body.y, body.w - creditWidth - size, body.h);
    return (
      <Frame {...frame}>
        {day.facts.map((fact, i) => {
          const line = `${fact.year} · ${fact.text}`;
          return timed(i, <Block className="strong" box={area} size={fitFont(line, area.w, area.h, max, 0.6)} enter={i ? undefined : 2}>{line}</Block>);
        })}
        <Block className="muted credit" box={box(body.x + body.w - creditWidth, body.y, creditWidth, body.h)} size={size} enter={3}>{credit}</Block>
      </Frame>
    );
  }

  const side = kind === 'land' || kind === 'wide';
  const creditHeight = Math.max(16, body.h * 0.07);
  const dotsHeight = body.h * 0.06;
  const main = box(body.x, body.y, body.w, body.h - creditHeight - dotsHeight);
  const year = side ? box(main.x, main.y, main.w * 0.34, main.h) : box(main.x, main.y, main.w, main.h * 0.3);
  const text = side ? box(main.x + main.w * 0.38, main.y, main.w * 0.62, main.h) : box(main.x, main.y + main.h * 0.34, main.w, main.h * 0.66);
  const dot = Math.min(dotsHeight * 0.45, short * 0.018);
  const dotAt = (i) => box(body.x + body.w / 2 + (i - day.facts.length / 2) * dot * 2.4, body.y + main.h + dotsHeight * 0.3, dot, dot);
  const creditSize = Math.max(10, Math.min(creditHeight * 0.6, short * 0.022, body.w / (credit.length * 0.55)));

  return (
    <Frame {...frame}>
      <div className="panel enter enter--2" style={{ ...at(year), borderRadius: short * 0.025 }} />
      {day.facts.length > 1 && day.facts.map((fact, i) => <div key={fact.year + fact.text} className="panel dot" style={{ ...at(dotAt(i)), borderRadius: dot }} />)}
      {day.facts.map((fact, i) => timed(i, (
        <>
          <Block className="headline strong accent center" box={year} size={Math.min(year.h * 0.6, year.w / 2.8)} enter={i ? undefined : 2}>{fact.year}</Block>
          <Block className={`headline strong fact${side ? '' : ' center'}`} box={text} size={fitFont(fact.text, text.w, text.h * 0.94, max * 1.1, 0.6)} enter={i ? undefined : 3}>{fact.text}</Block>
          {day.facts.length > 1 && <div className="panel dot--on" style={{ ...at(dotAt(i)), borderRadius: dot }} />}
        </>
      )))}
      <Block className="muted credit center" box={box(body.x, body.y + body.h - creditHeight, body.w, creditHeight)} size={creditSize} enter={4}>{credit}</Block>
    </Frame>
  );
}

export default Board;
