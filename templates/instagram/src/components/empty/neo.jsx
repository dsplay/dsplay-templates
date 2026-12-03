import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { LAYOUT, box } from '../../util/layout-neo';
import Seal from '../seal';
import './neo.sass';

/** No posts: the card with a big notched seal (the Instagram glyph) and the message; never a blank screen. */
function Empty() {
  const { t } = useTranslation();
  const { stage, theme } = useView();
  const [cx, cy, cw, ch] = LAYOUT[stage.set].card;
  const wide = stage.set === 'wide';
  const d = wide ? 24 : 20;
  const seal = wide ? [cx + 12, cy + (ch - d) / 2, d, d] : [cx + cw / 2 - d / 2, cy + ch / 2 - d - 1, d, d];
  const message = wide ? [cx + d + 20, cy + 4, cw - d - 30, ch - 8] : [cx + 4, cy + ch / 2 + d / 2 - 2, cw - 8, 14];
  return (
    <div className="blocks">
      <Seal rect={seal} />
      <div className={`empty-message${wide ? ' left' : ''}`} style={{ ...box(message), color: theme.text }}>
        {t('No posts at the moment')}
      </div>
    </div>
  );
}

export default Empty;
