import { LOOK } from '@style';
import { oneLine } from '../../lib/layout';
import { areaPath, linePath, points } from '../../lib/chart';

/** The text sizes one card can hold; the board takes the smallest of all, so the cards read alike. */
export function cardSizes({
  box, strip, height, label, text, note,
}) {
  const width = box.w * 0.92;
  const labelSize = oneLine(label, width, strip ? height * 0.18 : box.h * 0.13, 0.64);
  return {
    valueSize: oneLine(text, width, strip ? height * 0.4 : box.h * 0.35, 0.66),
    labelSize,
    noteSize: oneLine(note, width, labelSize * (strip ? 0.75 : 0.82), 0.66),
  };
}

/** One indicator among several: its name, the number, what it refers to and, where there is room, a small line of its history. */
function Card({
  index, box, strip, height, radius, label, text, note, history, sizes,
}) {
  const { valueSize, labelSize, noteSize } = sizes;
  const spark = !strip && box.h > 70 && history.length > 1;
  const sw = box.w * 0.82;
  const sh = box.h * 0.2;
  const pts = spark ? points(history.map((h) => h.value), sw, sh, 3) : null;

  return (
    <div
      className={`cell card enter enter--${index + 1}`}
      style={{
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        borderRadius: radius,
        ...(strip ? {} : { backgroundColor: LOOK.card, border: `1px solid ${LOOK.line}` }),
      }}
    >
      <div
        className="card__sweep"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0), ${LOOK.accent}22, rgba(0, 0, 0, 0))`, WebkitAnimationDelay: `${index * 0.35}s`, animationDelay: `${index * 0.35}s` }}
      />
      <div className="cell__inner" style={{ width: box.w - (strip ? 0 : 2), height: box.h - (strip ? 0 : 2) }}>
        <div className="card__label" style={{ fontSize: labelSize, color: LOOK.accent }}>{label}</div>
        <div className="card__value" style={{ fontSize: valueSize }}>{text}</div>
        {!(strip && height < 100) && <div className="card__note" style={{ fontSize: noteSize, color: LOOK.sub }}>{note}</div>}
        {spark && (
          <svg className="card__spark" viewBox={`0 0 ${sw} ${sh}`} width={sw} height={sh} style={{ marginTop: box.h * 0.04 }} aria-hidden="true">
            <path d={areaPath(pts, sh)} fill={LOOK.accent} opacity="0.14" />
            <path d={linePath(pts)} fill="none" stroke={LOOK.accent} strokeWidth={Math.max(2, box.w * 0.006)} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

export default Card;
