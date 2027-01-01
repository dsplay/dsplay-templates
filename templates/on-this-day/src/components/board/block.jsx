export const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});

/** A block of text in the middle of its box (a table cell: old WebViews have no reliable flex). `enter` is its place in the entrance sequence. */
export function Block({
  className = '', box, size, enter, lang, children,
}) {
  return (
    <div className={`cell ${className}${enter === undefined ? '' : ` enter enter--${enter}`}`} style={{ ...at(box), fontSize: size }}>
      <div className="cell__inner" lang={lang} dir="auto" style={{ width: box.w, height: box.h }}>{children}</div>
    </div>
  );
}

const delayed = (ms) => (ms === undefined ? undefined : { WebkitAnimationDelay: `${ms}ms`, animationDelay: `${ms}ms` });

/** What is on screen only from `from` ms and until `until` ms after the template shows up. */
export function Phase({ from, until, children }) {
  return (
    <div className={`phase${from === undefined ? '' : ' phase--in'}`} style={delayed(from)}>
      <div className={`phase${until === undefined ? '' : ' phase--out'}`} style={delayed(until)}>{children}</div>
    </div>
  );
}
