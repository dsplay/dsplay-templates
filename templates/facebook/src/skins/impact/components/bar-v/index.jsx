import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { cleanText, metricsOf, formatCount } from '../../../../util/post';
import fitText from '../../../../util/clamp';
import { PAPER } from '../../ink';
import { contrast } from '../../../../util/color';
import Icon from '../../../../components/icons';
import Avatar from '../avatar';

const LABEL = { reactions: 'Reactions', comments: 'Comments', shares: 'Shares' };

/**
 * V bar (200x1920): the plate, an ink side strip (0.3 rem), top to bottom: network tile, avatar, name (Oswald caps, 2 lines),
 * the text in a white block without shadow (ellipsis), the metrics stacked. No media, no QR.
 */
function BarV({ post, user, enter }) {
  const { t } = useTranslation();
  const { settings, locale } = useView();
  const text = cleanText(post.text);
  const fit = fitText(text, {
    width: 16, height: 90, base: 3, min: 2.6, lines: 7, bold: false,
  });
  const name = settings.showUser && user ? String(user.name || '').trim() : '';
  const metrics = settings.showMetrics ? metricsOf(post) : [];
  const paper = settings.plateIsUnreadable;
  const color = paper ? settings.ink : settings.onPlate;
  const glyph = !paper && contrast(settings.plate, settings.ink) >= 4.5 ? settings.plate : PAPER;
  return (
    <div className={`bar-v${enter ? ' fade-in d0' : ''}`} style={{ backgroundColor: paper ? PAPER : 'transparent', color }}>
      <div className="strip" />
      {settings.showNetworkIcon && <div className="bar-tile"><Icon name="facebook" color={glyph} size={5.2} /></div>}
      {name && <div className="bar-avatar"><Avatar rect={10} user={user} border={0.3} /></div>}
      {name && <div className="bar-name">{name}</div>}
      {text && (
        <div className="bar-post" style={{ fontSize: `${fit.size}rem`, WebkitLineClamp: 7 }}>{fit.text}</div>
      )}
      {metrics.map((metric) => (
        <div className="bar-metric" key={metric.kind}>
          <Icon name={metric.kind} color={color} size={3} label={t(LABEL[metric.kind])} />
          <span>{formatCount(metric.value, locale)}</span>
        </div>
      ))}
    </div>
  );
}

export default BarV;
