import { box } from '../../layout';

/** A white block with an ink border and a hard shadow (sizes: l = 1.2 rem, m = 0.8, s = 0.4, none). `rect` [x, y, w, h] rem. */
function Block({
  rect, shadow = 'm', border = 0.6, children,
}) {
  return (
    <div className={`block sh-${shadow}`} style={{ ...box(rect), borderWidth: `${border}rem` }}>
      {children}
    </div>
  );
}

export default Block;
