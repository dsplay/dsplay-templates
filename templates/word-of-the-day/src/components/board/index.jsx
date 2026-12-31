import { useTranslation } from 'react-i18next';
import { stageOf, typeOf } from '../../lib/layout';
import Mark from './mark';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });

/** A block of text in the middle of its box (a table cell: old WebViews have no reliable flex). */
function Cell({
  className, box, size, lang, dir, children,
}) {
  return (
    <div className={`cell ${className}`} style={{ ...at(box), fontSize: size }}>
      <div className="cell__inner" lang={lang} dir={dir} style={{ width: box.w, height: box.h }}>{children}</div>
    </div>
  );
}

/** One word on screen: balloons, heading, language, the word with its pronunciation, meaning and example, and the time bar. Looks are the style's sass. */
function Board({
  day, language, wordLang, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const title = t('Word of the day');
  const chip = language ? t(language) : '';
  const type = typeOf(stage, { title, chip, day });
  const short = Math.min(stage.width, stage.height);
  const big = Math.max(width, height) * 0.55;
  const orb = { width: big, height: big };
  const inset = short * 0.03;

  return (
    <div className={`board board--${stage.kind}`} style={{ width, height }}>
      <div className="orb orb--a" style={orb} />
      <div className="orb orb--b" style={orb} />
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(0, ${height}px) rotate(-90deg)`) : {}),
        }}
      >
        <div className="board__content">
          <div
            className="board__note"
            style={{
              left: inset, top: inset, width: stage.width - inset * 2, height: stage.height - inset * 2, borderRadius: short * 0.02,
            }}
          />
          <Mark style={at(stage.mark)} />
          <Cell className="board__title enter enter--0" box={stage.title} size={type.title}>{title}</Cell>
          {stage.chip && chip && <Cell className="board__chip enter enter--1" box={stage.chip} size={type.chip}>{chip}</Cell>}
          <Cell className="board__word enter enter--2" box={stage.word} size={type.word} lang={wordLang} dir={stage.meaning ? 'auto' : undefined}>{type.headline}</Cell>
          {stage.meta && type.meta && <Cell className="board__meta enter enter--3" box={stage.meta} size={type.metaSize}>{type.meta}</Cell>}
          {stage.meaning && <Cell className="board__meaning enter enter--4" box={stage.meaning} size={type.meaning}>{day.meaning}</Cell>}
          {stage.example && day.example && (
            <Cell className="board__example enter enter--5" box={stage.example} size={type.example}>
              <div lang={wordLang} dir="auto">{`“${day.example}”`}</div>
              {day.translation && <div className="board__translation" style={{ fontSize: type.translation, marginTop: type.translation * 0.4 }}>{day.translation}</div>}
            </Cell>
          )}
          <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
            <div className="board__bar-fill" style={lasting(time)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Board;
