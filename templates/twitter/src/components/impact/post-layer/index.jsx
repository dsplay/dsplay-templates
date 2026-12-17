import { useView } from '../../../hooks/view-context';
import useImages from '../../../hooks/use-images';
import { mediaItems } from '../../../util/media';
import plainText from '../../../util/text';
import { segmentsOf, shownText } from '../../../util/post';
import formatCount from '../../../util/metrics';
import formatPostDate from '../../../util/date';
import fitText from '../../../util/fit';
import planFor, { box } from '../../../util/impact/layout';
import Block from '../block';
import Avatar from '../avatar';
import NetTile from '../net-tile';
import Metric from '../metric';
import QrTile from '../qr-tile';
import LogoTile from '../logo-tile';
import MediaWell from '../media-well';
import PostText from '../post-text';
import './style.sass';

const WIDE_TEXT = { land: [9, 4.5], port: [9, 4.5], sq: [6, 4.0], wide: [6, 4.0] };
const TEXT = {
  land: [5.0, 4.5], port: [5.0, 4.5], sq: [4.2, 4.0], wide: [4.4, 4.0],
};

/** Name (Oswald 700, caps) + handle (Roboto 700) of the header, fitted to the box without measuring the DOM. */
function Identity({ plan, user }) {
  const {
    rect, size, handleSize, lines, inline,
  } = plan.name;
  const name = String(user.name || user.username || '').toUpperCase();
  const handle = user.username ? `@${user.username}` : '';
  const room = rect[3] - (inline ? 0 : handleSize * 1.3);
  const fit = fitText(name, {
    width: inline ? rect[2] * 0.6 : rect[2], height: Math.max(room, size * 1.05), base: size, min: 3.4, maxLines: lines, lineHeight: 1.05, condensed: true,
  });
  return (
    <div className={`identity${inline ? ' inline' : ''}`} style={box(rect)}>
      <div className="identity-name" style={{ fontSize: `${fit.size}rem`, WebkitLineClamp: fit.lines }}>{name}</div>
      {handle && <div className="identity-handle" style={{ fontSize: `${handleSize}rem` }}>{handle}</div>}
    </div>
  );
}

function PostLayer({ post, user, first }) {
  const {
    stage, settings, locale, logos,
  } = useView();
  const { set } = stage;
  const items = mediaItems(post);
  const loaded = useImages(items.map((item) => item.src));
  const shown = items.filter((item) => loaded.ok.includes(item.src));
  const hasMedia = shown.length > 0 || (loaded.pending && items.length > 0);
  const text = plainText(post.text);
  const segments = segmentsOf(text);
  const hasText = Boolean(text);
  const hasUser = settings.showUser && Boolean(user && (user.name || user.username));
  const metrics = settings.showMetrics
    ? [{ kind: 'likes', label: formatCount(post.likes, locale) }, { kind: 'shares', label: formatCount(post.shares, locale) }].filter((m) => m.label)
    : [];
  const dateLabel = settings.showDate ? formatPostDate(post.created, locale) : '';
  const link = typeof post.link === 'string' ? post.link.trim() : '';

  const plan = planFor(set, {
    hasMedia,
    hasText,
    hasUser,
    showSeal: settings.showNetworkIcon,
    showQr: settings.showQrCode && Boolean(link),
    showLogo: settings.hasLogo && logos.company.status !== 'none',
    dateLabel,
    metrics,
  });

  const [base, min] = (plan.wideText ? WIDE_TEXT : TEXT)[set];
  const fit = plan.textRect ? fitText(shownText(segments), {
    width: plan.textRect[2],
    height: plan.textRect[3],
    base,
    min,
    maxLines: plan.wideText ? 5 : (plan.S.textLines || 3),
  }) : null;

  const rise = first && settings.animationEnabled;
  const cls = (n) => (rise ? ` fade-in b${n}` : '');
  const metricIcon = plan.S.metricIcon;
  const metricNum = plan.S.metricNum;

  return (
    <div className="layer-content">
      <div className={`block${cls(2)}`}>
        {plan.media && <MediaWell media={plan.media} items={shown} fit={settings.mediaFit} />}
      </div>
      <div className={`block${cls(3)}`}>
        {plan.text && <Block rect={plan.text.rect} shadow={plan.text.shadow} />}
        {plan.textRect && <PostText rect={plan.textRect} segments={segments} fit={fit} center={plan.wideText} />}
      </div>
      <div className={`block${cls(4)}`}>
        {plan.footer && <Block rect={plan.footer.rect} shadow={plan.footer.shadow} />}
        {plan.qr && <QrTile rect={plan.qr} link={link} />}
        {plan.date && (
          <div
            className={`post-date${plan.date.lines === 2 ? ' two' : ''}`}
            style={{ ...box(plan.date.rect), fontSize: `${plan.date.size}rem` }}
          >
            {plan.date.lines === 2 ? plan.date.text.split(' ').map((part) => <div key={part}>{part}</div>) : plan.date.text}
          </div>
        )}
        {plan.metrics.map((m) => <Metric key={m.kind} rect={m.rect} kind={m.kind} label={m.label} iconSize={metricIcon} numSize={metricNum} />)}
        {plan.logo && <LogoTile rect={plan.logo} />}
      </div>
      <div className={`block${cls(1)}`}>
        {plan.header && <Block rect={plan.header.rect} shadow={plan.header.shadow} />}
        {plan.avatar && <Avatar rect={plan.avatar} user={user} border={set === 'sq' || set === 'wide' ? 0.4 : 0.6} />}
        {plan.name && <Identity plan={plan} user={user} />}
        {plan.tile && <NetTile rect={plan.tile} />}
      </div>
    </div>
  );
}

export default PostLayer;
