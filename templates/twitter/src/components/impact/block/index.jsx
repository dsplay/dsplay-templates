import { box, SHADOW } from '../../../util/impact/layout';
import { INK, PAPER } from '../../../util/impact/palette';
import './style.sass';

/** A white block with an ink border and a hard shadow (blur 0). `shadow`: 'xl' | 'md' | 'sm' | undefined. */
function Block({
  rect, border = 0.6, shadow, background = PAPER, children,
}) {
  const d = SHADOW[shadow];
  const style = {
    ...box(rect),
    borderWidth: `${border}rem`,
    backgroundColor: background,
    ...(d ? { boxShadow: `${d}rem ${d}rem 0 ${INK}` } : {}),
  };
  return <div className="block-box" style={style}>{children}</div>;
}

export default Block;
