import { CHIP_DARK } from '@style';
import { layoutBlocks } from '../../lib/layout';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});

const ICON = 'M7 14.500a4 4 0 1 1 1-7.900 5 5 0 0 1 9.600 1.400 3.300 3.300 0 0 1-.600 6.500 M12.500 11.500l-2.500 4.500h3.500l-2.500 4.500';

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
              <div className="cell__inner" dir="auto" translate={b.text === 'Google Maps' ? 'no' : undefined} style={{ width: b.box.w, height: b.box.h }}>
                {b.text}
                {b.credit && <span className="attribution attribution--beside" translate="no">Google Maps</span>}
              </div>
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
