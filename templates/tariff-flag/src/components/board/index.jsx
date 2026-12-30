import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import { stageOf, typeOf } from '../../lib/layout';
import { money } from '../../lib/model';
import { paint, radial, stripesImage } from '../../lib/colors';
import MONTHS from '../../lib/months';
import FLAG_NAMES from '../../lib/flag-names';
import Flag from './flag';
import History from './history';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });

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

/** The month's flag: waving mark, heading, month, the flag's name, what it costs, the recent months, the source and the time bar. */
function Board({
  data, lng, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const strip = stage.kind === 'strip';
  const title = t('Electricity tariff flag');
  // the level number never wraps to a line of its own
  const name = t(FLAG_NAMES[data.flag]).replace(/ (\d)$/, '\u00a0$1');
  const chip = `${t(MONTHS[data.month - 1])} ${data.year}`;
  const cost = data.cost > 0 ? t('+ {{cost}} per 100 kWh, before taxes', { cost: money(data.cost, lng) }) : t('No extra charge on the bill');
  // a strip has one line for both
  const fact = strip ? `${name} · ${cost}` : name;
  const type = typeOf(stage, {
    title, chip, name: fact, detail: cost,
  });
  const colors = paint(data.flag, LOOK);
  const short = Math.min(stage.width, stage.height);
  const big = Math.max(width, height) * 0.55;
  const orb = (i) => ({ width: big, height: big, ...(colors.orbs ? { backgroundImage: radial(colors.orbs[i], 1, 70) } : {}) });
  const inset = short * 0.03;

  return (
    <div className={`board board--${stage.kind}`} style={{ width, height, ...colors.board }}>
      <div className="orb orb--a" style={orb(0)} />
      <div className="orb orb--b" style={orb(1)} />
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
          <div className="board__stripes" style={{ backgroundImage: stripesImage(strip ? 45 : 135, colors.stripes) }} />
          <Flag style={at(stage.mark)} color={colors.mark} />
          <Cell className="board__title enter enter--0" box={stage.title} size={type.title}>{title}</Cell>
          {stage.chip && <Cell className="board__chip enter enter--1" box={stage.chip} size={type.chip}>{chip}</Cell>}
          <Cell className="board__fact enter enter--2" box={stage.fact} size={type.name} color={colors.name}>{fact}</Cell>
          {stage.detail && <Cell className="board__detail enter enter--3" box={stage.detail} size={type.detail}>{cost}</Cell>}
          {stage.history && data.history.length > 1 && (
            <History
              box={stage.history}
              months={data.history}
              names={data.history.map((item) => t(MONTHS[item.month - 1]).slice(0, lng === 'fr' ? 4 : 3))}
              current={colors.current}
              ring={colors.ring}
            />
          )}
          {stage.source && <Cell className="board__source enter enter--4" box={stage.source} size={stage.source.h * 0.75}>{t('Source: ANEEL')}</Cell>}
          <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
            <div className="board__bar-fill" style={{ ...lasting(time), backgroundColor: colors.mark }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Board;
