import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import { fitFont, oneLine, stageOf } from '../../lib/layout';
import { percent } from '../../lib/model';
import { MONTHS, TEXTS } from '../../lib/texts';
import Card, { cardSizes } from './card';
import Chart from './chart';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });
const orbImage = (color) => `radial-gradient(circle at center, ${color} 0%, rgba(0, 0, 0, 0) 70%)`;

/** A block of text in the middle of its box (a table cell: old WebViews have no reliable flex). */
function Cell({
  className, box, size, color, children,
}) {
  return (
    <div className={`cell ${className}`} style={{ ...at(box), fontSize: size, color }}>
      <div className="cell__inner" style={{ width: box.w, height: box.h }}>{children}</div>
    </div>
  );
}

/** One indicator fills the screen with its chart; two to four share it as cards. */
function Board({
  indicators, lng, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height, indicators.length);
  const { kind } = stage;
  const strip = kind === 'strip';
  const short = Math.min(stage.width, stage.height);
  const one = indicators.length === 1 ? indicators[0] : null;
  const title = t(one ? TEXTS[one.id].name : 'Economic indicators');
  // the month is written in lower case where the language does so in a sentence
  const monthName = (month) => {
    const name = t(MONTHS[month - 1]);
    return lng === 'de' || lng === 'en' ? name : name.toLowerCase();
  };
  const noteOf = (item, key) => t(TEXTS[item.id][key], { month: monthName(item.month) });
  const titleSize = fitFont(title, stage.title.w * 0.96, stage.title.h, strip ? stage.height * 0.3 : Math.min(short * 0.075, stage.title.h * 0.62), 0.6);
  const big = Math.max(width, height) * 0.55;

  const cards = one ? [] : indicators.map((item, i) => ({
    item, box: stage.cards[i], label: t(TEXTS[item.id].label), text: percent(item.value, lng), note: noteOf(item, 'note'),
  }));
  const each = cards.map((card) => cardSizes({ ...card, strip, height: stage.height }));
  const sizes = Object.fromEntries(['valueSize', 'labelSize', 'noteSize'].map((key) => [key, Math.min(...each.map((s) => s[key]))]));

  let value = null;
  if (one) {
    const b = stage.value;
    const text = percent(one.value, lng);
    const note = noteOf(one, 'longNote');
    const size = oneLine(text, b.w, b.h * (strip ? 0.6 : 0.66), 0.62);
    value = (
      <div className="cell big enter enter--1" style={at(b)}>
        <div className="cell__inner" style={{ width: b.w, height: b.h }}>
          <div className="big__value" style={{ fontSize: size, color: LOOK.accent }}>{text}</div>
          {!(strip && stage.height < 100) && (
            <div className="big__note" style={{ fontSize: fitFont(note, b.w, b.h * 0.3, b.h * (strip ? 0.16 : 0.14), 0.55), color: LOOK.sub }}>{note}</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`board board--${kind}`}
      style={{
        width, height, backgroundColor: LOOK.bg, color: LOOK.fg,
      }}
    >
      <div className="orb orb--a" style={{ width: big, height: big, backgroundImage: orbImage(LOOK.orbA) }} />
      <div className="orb orb--b" style={{ width: big, height: big, backgroundImage: orbImage(LOOK.orbB) }} />
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(0, ${height}px) rotate(-90deg)`) : {}),
        }}
      >
        <Cell className="title enter enter--0" box={stage.title} size={titleSize}>{title}</Cell>
        {one ? value : cards.map((card, i) => (
          <Card
            key={card.item.id}
            index={i}
            box={card.box}
            strip={strip}
            height={stage.height}
            radius={short * 0.018}
            label={card.label}
            text={card.text}
            note={card.note}
            history={card.item.history}
            sizes={sizes}
          />
        ))}
        {one && (
          <Chart
            box={stage.chart}
            data={one.history}
            kind={TEXTS[one.id].kind}
            head={strip ? null : t(TEXTS[one.id].head)}
            names={one.history.map((h) => t(MONTHS[h.month - 1]).slice(0, lng === 'fr' ? 4 : 3))}
            lng={lng}
            short={short}
          />
        )}
        {stage.source && (
          <Cell className="source enter enter--4" box={stage.source} size={oneLine(t('Source: Central Bank of Brazil'), stage.source.w, stage.source.h * 0.75)} color={LOOK.sub}>
            {t('Source: Central Bank of Brazil')}
          </Cell>
        )}
        <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
          <div className="board__bar-fill" style={{ ...lasting(time), backgroundColor: LOOK.accent }} />
        </div>
      </div>
    </div>
  );
}

export default Board;
