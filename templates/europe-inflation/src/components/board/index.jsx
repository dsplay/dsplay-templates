import { CHIP_DARK } from '@style';
import { layoutBlocks } from '../../lib/layout';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});

const ICON = 'M16.500 6a6.500 6.500 0 1 0 0 12 M5 10.500h8 M5 13.500h7 M19 20V11 M16.500 13.500 19 11l2.500 2.500';

/** Draws the blocks of `layoutBlocks`. Text sits in a table cell: old WebViews have no reliable flex. */
function Board({
  view, time, width, height,
}) {
  const {
    turned, kind, w, h, blocks, icon, bar,
  } = layoutBlocks(view, width, height, CHIP_DARK);
  const turn = `translate(0px, ${height}px) rotate(-90deg)`;
  const stage = turned ? {
    width: w, height: h, WebkitTransform: turn, transform: turn,
  } : { width: w, height: h };

  return (
    <div className={`board board--${kind}`} style={{ width, height }}>
      <div className="board__stage" style={stage}>
        <div className="orb orb--a" style={{ width: Math.max(w, h) * 0.7, height: Math.max(w, h) * 0.7 }} />
        <div className="orb orb--b" style={{ width: Math.max(w, h) * 0.6, height: Math.max(w, h) * 0.6 }} />
        {blocks.map((b, i) => {
          const enter = b.enter === undefined ? '' : ` enter enter--${b.enter}`;
          // the position of a block in the list is what it is
          // eslint-disable-next-line react/no-array-index-key
          const key = `${i}-${b.cls}`;
          const style = { ...at(b.box), borderRadius: b.radius, backgroundColor: b.background };
          if (!b.text) return <div key={key} className={`block ${b.cls}${enter}`} style={style} />;
          return (
            <div key={key} className={`block cell ${b.cls}${enter}`} style={{ ...style, fontSize: b.size, color: b.color }}>
              <div className="cell__inner" dir="auto" style={{ width: b.box.w, height: b.box.h }}>{b.text}</div>
            </div>
          );
        })}
        <div className="mark" style={at(icon)}>
          <svg className="mark__float" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d={ICON} />
          </svg>
        </div>
        <div className="board__bar" style={at(bar)}>
          <div className="board__bar-fill fill" style={{ WebkitAnimationDuration: `${time}ms`, animationDuration: `${time}ms` }} />
        </div>
      </div>
    </div>
  );
}

export default Board;
