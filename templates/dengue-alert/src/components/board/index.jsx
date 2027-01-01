import { CHIP_DARK } from '@style';
import { layoutBlocks } from '../../lib/layout';
import './style.sass';

const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});

const ICON = 'M12 3v3 M10.6 7.4a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0 M12 8.8c1.3.8 1.7 2 1.5 3.4-.3 2.2-.9 5.3-1.5 7.300-.6-2-1.2-5.1-1.500-7.300-.2-1.4.2-2.6 1.5-3.400z M13.5 10.6c2.8-2.800 6.600-3.600 7.300-2 .7 1.700-2.800 3.600-7.300 3.200 M10.5 10.600c-2.800-2.800-6.600-3.600-7.300-2-.7 1.700 2.800 3.600 7.300 3.200 M10.900 6.600 8.5 5.200 7.500 2.800 M13.100 6.600l2.400-1.400 1-2.400 M10.800 13.800 7.800 15.500 6.500 20.500 M13.200 13.800l3 1.700 1.300 5';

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
