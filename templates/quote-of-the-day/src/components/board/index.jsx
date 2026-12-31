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
function Cell({ className, box, size, children }) {
  return (
    <div className={`cell ${className}`} style={{ ...at(box), fontSize: size }}>
      <div className="cell__inner" style={{ width: box.w, height: box.h }}>{children}</div>
    </div>
  );
}

/** One quote on screen: quotation marks, heading, theme, the quote with its author and the time bar. Looks are the style's sass. */
function Board({
  day, theme, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const title = t('Quote of the day');
  const chip = theme ? t(theme) : '';
  const type = typeOf(stage, {
    title, chip, quote: day.text, author: day.author,
  });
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
          <Cell className="board__quote enter enter--2" box={stage.quote} size={type.quote}>
            <div>{type.text}</div>
            {type.by && <div className="board__by enter enter--3" style={{ fontSize: type.bySize, marginTop: type.bySize * (stage.kind === 'strip' ? 0.15 : 0.6) }}>{type.by}</div>}
          </Cell>
          <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
            <div className="board__bar-fill" style={lasting(time)} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Board;
