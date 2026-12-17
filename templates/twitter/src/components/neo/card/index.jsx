import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import { toRgba } from '../../../util/color';
import Seal from '../seal';
import './style.sass';

const CARD = { land: [6, 6, 180, 96], port: [6, 6, 96, 180], sq: [6, 6, 96, 96], wide: [3, 3, 186, 42] };

/** The static elevated card (the relief formats). Over a photo the two shadows become one soft dark one (spec, section 3). */
export function CardSurface() {
  const { stage, theme, onPhoto } = useView();
  const shadow = onPhoto ? `0.6rem 0.6rem 1.4rem ${toRgba('#000000', 0.45)}` : reliefShadow(theme, 'elevated2');
  return <div className="card" style={{ ...box(CARD[stage.set]), backgroundColor: theme.base, boxShadow: shadow }} />;
}

/** No posts: a large notched seal and the message, never a blank screen. */
export function EmptyCard() {
  const { t } = useTranslation();
  const { stage, theme } = useView();
  const [cx, cy, cw, ch] = CARD[stage.set];
  const wide = stage.set === 'wide';
  const d = wide ? 20 : 20;
  const seal = wide ? [cx + 12, cy + (ch - d) / 2, d, d] : [cx + cw / 2 - d / 2, cy + ch / 2 - d - 2, d, d];
  const message = wide ? [cx + 38, cy + (ch - 10) / 2, cw - 50, 10] : [cx + 6, cy + ch / 2 + 2, cw - 12, 10];
  return (
    <div className="empty-layer">
      <Seal rect={seal} />
      <div className="empty-message" style={{ ...box(message), color: theme.text, textAlign: wide ? 'left' : 'center' }}>
        {t('No posts at the moment')}
      </div>
    </div>
  );
}
