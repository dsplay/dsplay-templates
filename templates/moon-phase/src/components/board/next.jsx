import { useTranslation } from 'react-i18next';
import { LOOK } from '@style';
import Moon from './moon';
import { NEXT_SHAPES } from '../../lib/model';
import { MONTHS, shortDate, TEXTS } from '../../lib/texts';

/** The next principal phases: a row, or a list on a narrow column. */
function Next({
  box, items, south, kind, lng,
}) {
  const { t } = useTranslation();
  if (!items.length) return null;
  const list = kind === 'column';
  const strip = kind === 'strip';
  // the moon beside the words (a list or a strip) or above them
  const beside = list || strip;
  const w = list ? box.w : box.w / 4;
  const h = list ? box.h / 4 : box.h;
  const names = items.map((item) => t(TEXTS[item.phase].short));
  const chars = Math.max(...names.map((n) => n.length), 6);
  let size = Math.min(h * 0.52, w * 0.6);
  if (list) size = Math.min(h * 0.7, w * 0.34);
  if (strip) size = h * 0.6;
  const font = beside
    ? Math.min(h * (strip ? 0.3 : 0.24), (w - size * 1.3) / (chars * 0.6))
    : Math.min(h * 0.19, w / (chars * 0.62));

  return (
    <div
      className="next enter enter--4"
      style={{
        left: box.x, top: box.y, width: box.w, height: box.h,
      }}
    >
      {items.map((item, i) => (
        <div
          key={`${item.month}-${item.day}`}
          className="next__item"
          style={{
            left: list ? 0 : i * w, top: list ? i * h : 0, width: w, height: h,
          }}
        >
          <div className={`next__row ${beside ? 'next__row--beside' : ''}`} style={{ width: w, height: h }}>
            <div className="next__cell">
              <div className="next__moon">
                <Moon {...NEXT_SHAPES[item.phase]} south={south} size={size} />
              </div>
              <div className="next__text" style={{ fontSize: font, marginLeft: beside ? size * 0.18 : 0, ...(list ? { width: chars * font * 0.62 } : {}) }}>
                <div className="next__name">{names[i]}</div>
                <div className="next__day" style={{ color: LOOK.sub }}>{shortDate(lng, item.day, t(MONTHS[item.month - 1]))}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Next;
