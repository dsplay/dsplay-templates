import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { INK, PAPER } from '../../util/plate';
import { box, SHADOW } from '../../util/layout-impact';
import Seal from '../seal';
import './impact.sass';

/** No posts: the big network tile (border 1.0, large hard shadow) and the message in a white block, on the plate. Never blank. */
function Empty() {
  const { t } = useTranslation();
  const { stage } = useView();
  const [w, h] = [stage.w, stage.h];
  const wide = stage.set === 'wide';
  const tile = wide ? 28 : 24;
  const tileRect = wide ? [12, (h - tile) / 2, tile, tile] : [(w - tile) / 2 - 1, h / 2 - tile - 4, tile, tile];
  const messageRect = wide ? [12 + tile + 12, (h - 20) / 2, w - tile - 12 - 12 - 12 - 12, 20] : [10, h / 2 + 2, w - 20 - 1.2, 18];
  return (
    <div className="blocks">
      <div className="block" style={{ position: 'absolute', left: 0, top: 0 }}>
        <Seal rect={tileRect} border={1.0} shadow={SHADOW.large} />
      </div>
      <div
        className="block empty-message"
        style={{
          ...box(messageRect), border: `0.6rem solid ${INK}`, backgroundColor: PAPER, boxShadow: SHADOW.medium,
        }}
      >
        {t('No posts at the moment')}
      </div>
    </div>
  );
}

export default Empty;
