import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { cleanText, metricsOf, formatCount } from '../../../../util/post';
import fitText from '../../../../util/clamp';
import Icon from '../../../../components/icons';
import Avatar from '../avatar';

const LABEL = { reactions: 'Reactions', comments: 'Comments', shares: 'Shares' };

/** V bar (200x1920): flat column on the base, top to bottom: glyph, avatar, name, text (ellipsis), metrics stacked. */
function BarV({ post, user, enter }) {
  const { t } = useTranslation();
  const { theme, settings, locale } = useView();
  const text = cleanText(post.text);
  const fit = fitText(text, {
    width: 18, height: 100, base: 3, min: 2.6, lines: 8,
  });
  const name = settings.showUser && user ? String(user.name || '').trim() : '';
  const metrics = settings.showMetrics ? metricsOf(post) : [];
  return (
    <div className={`bar-v${enter ? ' fade-in d0' : ''}`}>
      {settings.showNetworkIcon && <Icon name="facebook" color={theme.accentText} size={5} />}
      {name && <div className="bar-avatar"><Avatar rect={10} user={user} flat /></div>}
      {name && <div className="bar-name" style={{ color: theme.text }}>{name}</div>}
      {text && (
        <div className="bar-post" style={{ color: theme.text, fontSize: `${fit.size}rem`, WebkitLineClamp: 8 }}>
          {fit.text}
        </div>
      )}
      {metrics.map((metric) => (
        <div className="bar-metric" key={metric.kind} style={{ color: theme.text }}>
          <Icon name={metric.kind} color={theme.accentText} size={3} label={t(LABEL[metric.kind])} />
          <span>{formatCount(metric.value, locale)}</span>
        </div>
      ))}
    </div>
  );
}

export default BarV;
