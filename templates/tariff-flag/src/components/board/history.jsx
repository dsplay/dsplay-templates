import { FLAG_COLORS } from '../../lib/colors';

/** The last months, each a dot in its flag's colour; the month on screen is the last, ringed and beating. */
function History({
  box, months, names, current, ring,
}) {
  const step = box.w / 6;
  const dot = Math.min(box.h * 0.56, step * 0.5);
  const size = Math.min(box.h * 0.24, step * 0.3);
  return (
    <div
      className="history enter enter--4"
      style={{
        left: box.x, top: box.y, width: box.w, height: box.h,
      }}
    >
      {months.map((item, i) => {
        const last = i === months.length - 1;
        let border = 'none';
        if (last) border = `${Math.max(3, dot * 0.16)}px solid ${current}`;
        else if (ring) border = `${Math.max(2, dot * 0.07)}px solid ${ring}`;
        return (
          <div className="history__month" key={`${item.year}-${item.month}`} style={{ width: step, height: box.h }}>
            <div
              className={`history__dot${last ? ' history__dot--current' : ''}`}
              style={{
                width: dot, height: dot, backgroundColor: FLAG_COLORS[item.flag].color, border,
              }}
            />
            <div className="history__name" style={{ fontSize: size, marginTop: dot * 0.18 }}>{names[i]}</div>
          </div>
        );
      })}
    </div>
  );
}

export default History;
