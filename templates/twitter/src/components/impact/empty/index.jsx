import { useTranslation } from 'react-i18next';
import { useView } from '../../../hooks/view-context';
import { box } from '../../../util/impact/layout';
import { INK } from '../../../util/impact/palette';
import Block from '../block';
import { XMark } from '../../icon';
import './style.sass';

const DESIGN = { land: [192, 108], port: [108, 192], sq: [108, 108], wide: [192, 48] };

/** No posts: the network tile, large (24 rem, border 1.0, hard shadow), and the message in a white block, on the plate. */
function EmptyCard() {
  const { t } = useTranslation();
  const { stage } = useView();
  const [w, h] = DESIGN[stage.set];
  const wide = stage.set === 'wide';
  const d = wide ? 24 : 24;
  const tile = wide ? [12, (h - d) / 2 - 1.2, d, d] : [w / 2 - d / 2 - 1.2, h / 2 - d - 6, d, d];
  const message = wide ? [46, (h - 20) / 2 - 1, w - 46 - 14, 20] : [8, h / 2 + 2, w - 18, 22];
  return (
    <div className="empty-layer">
      <Block rect={tile} border={1} shadow="xl">
        <div className="empty-glyph"><XMark color={INK} label={t('X')} /></div>
      </Block>
      <Block rect={message} shadow="md" />
      <div className="empty-message" style={box(message)}>{t('No posts at the moment')}</div>
    </div>
  );
}

export default EmptyCard;
