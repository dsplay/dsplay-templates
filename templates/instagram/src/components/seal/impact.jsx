import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { INK, PAPER } from '../../util/plate';
import { contrast } from '../../util/color';
import { box } from '../../util/layout-impact';
import { InstagramIcon } from '../icons';
import './impact.sass';

/**
 * The network tile: a square with a thick ink border and the Instagram outline glyph in ink (relief-free, hard corners).
 * `size` in rem. `tone` 'paper' = white square, border 0.6 (header block); 'ink' = ink square with the glyph in the plate
 * color (H bar); `rect` places it absolutely; `shadow` adds the hard shadow (empty state).
 */
function Seal({
  size, rect, tone = 'paper', border = 0.6, shadow,
}) {
  const { t } = useTranslation();
  const { plate } = useView();
  const inkTile = tone === 'ink';
  // glyph on the ink tile: the plate color when it reads on ink (4.5:1), else paper
  const glyph = inkTile ? (contrast(INK, plate) >= 4.5 ? plate : PAPER) : INK;
  const style = {
    ...(rect ? box(rect) : { width: `${size}rem`, height: `${size}rem` }),
    backgroundColor: inkTile ? INK : PAPER,
    border: `${border}rem solid ${INK}`,
    boxShadow: shadow || 'none',
  };
  return (
    <div className="seal" style={style}>
      <InstagramIcon color={glyph} label={t('Instagram')} />
    </div>
  );
}

export default Seal;
