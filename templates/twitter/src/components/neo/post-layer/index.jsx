import { useView } from '../../../hooks/view-context';
import useImages from '../../../hooks/use-images';
import { mediaItems } from '../../../util/media';
import plainText from '../../../util/text';
import { segmentsOf, shownText } from '../../../util/post';
import formatCount from '../../../util/metrics';
import formatPostDate from '../../../util/date';
import fitText from '../../../util/fit';
import { reliefShadow } from '../../../util/neo/theme';
import planFor, { box } from '../../../util/neo/layout';
import Avatar from '../avatar';
import Seal from '../seal';
import Chip from '../chip';
import QrTile from '../qr-tile';
import LogoTile from '../logo-tile';
import MediaWell from '../media-well';
import PostText from '../post-text';
import './style.sass';

// size of the post text per format: [base, minimum] in rem (the floor of the spec is 4.5; the small formats go to 4.0)
const TEXT = {
  land: [5.0, 4.5], port: [5.0, 4.5], sq: [4.2, 4.0], wide: [4.4, 4.0],
};
const WELL_TEXT = { land: [9, 4.5], port: [9, 4.5], sq: [6, 4.0], wide: [6, 4.0] };

/** Name + handle of the header, fitted to the box without measuring the DOM. */
function Identity({ plan, user }) {
  const { theme } = useView();
  const { rect, size, handleSize, lines, inline } = plan.name;
  const name = user.name || user.username || '';
  const handle = user.username ? `@${user.username}` : '';
  const room = rect[3] - (inline ? 0 : handleSize * 1.25);
  const fit = fitText(name, {
    width: inline ? rect[2] * 0.62 : rect[2], height: Math.max(room, size * 1.1), base: size, min: 3.4, maxLines: lines, lineHeight: 1.1,
  });
  return (
    <div className={`identity${inline ? ' inline' : ''}`} style={box(rect)}>
      <div className="identity-name" style={{ fontSize: `${fit.size}rem`, color: theme.text, WebkitLineClamp: fit.lines }}>{name}</div>
      {handle && (
        <div className="identity-handle" style={{ fontSize: `${handleSize}rem`, color: theme.accentText }}>{handle}</div>
      )}
    </div>
  );
}

function PostLayer({ post, user, first }) {
  const {
    stage, settings, locale, theme, logos,
  } = useView();
  const set = stage.set;
  const items = mediaItems(post);
  const loaded = useImages(items.map((item) => item.src));
  const shown = items.filter((item) => loaded.ok.includes(item.src));
  const hasMedia = shown.length > 0 || (loaded.pending && items.length > 0);
  const text = plainText(post.text);
  const segments = segmentsOf(text);
  const hasText = Boolean(text);
  const hasUser = settings.showUser && Boolean(user && (user.name || user.username));
  const chips = settings.showMetrics
    ? [{ kind: 'likes', label: formatCount(post.likes, locale) }, { kind: 'shares', label: formatCount(post.shares, locale) }].filter((c) => c.label)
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
    chips,
  });

  const [base, min] = (plan.wideText ? WELL_TEXT : TEXT)[set];
  const fit = plan.textRect ? fitText(shownText(segments), {
    width: plan.textRect[2], height: plan.textRect[3], base, min, maxLines: plan.wideText ? 5 : 99,
  }) : null;

  const rise = first && settings.animationEnabled;
  const cls = (n) => (rise ? ` fade-in b${n}` : '');

  return (
    <div className="layer-content">
      <div className={`block${cls(1)}`}>
        {plan.avatar && <Avatar rect={plan.avatar} user={user} />}
        {plan.name && <Identity plan={plan} user={user} />}
        {plan.seal && <Seal rect={plan.seal} flat={plan.sealFlat} />}
      </div>
      <div className={`block${cls(2)}`}>
        {plan.well && plan.well.kind === 'media' && <MediaWell rect={plan.well.rect} items={shown} fit={settings.mediaFit} />}
        {plan.well && plan.well.kind === 'text' && (
          <div className="text-well" style={{ ...box(plan.well.rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset') }} />
        )}
      </div>
      <div className={`block${cls(3)}`}>
        {plan.textRect && <PostText rect={plan.textRect} segments={segments} fit={fit} center={plan.wideText} />}
      </div>
      <div className={`block${cls(4)}`}>
        {plan.qr && <QrTile rect={plan.qr} link={link} />}
        {plan.date && (
          <div
            className={`post-date${plan.date.lines === 2 ? ' two' : ''}`}
            style={{ ...box(plan.date.rect), fontSize: `${plan.date.size}rem`, color: theme.muted }}
          >
            {plan.date.lines === 2 ? plan.date.text.split(' ').map((part) => <div key={part}>{part}</div>) : plan.date.text}
          </div>
        )}
        {plan.chips.map((chip) => <Chip key={chip.kind} rect={chip.rect} kind={chip.kind} label={chip.label} />)}
        {plan.logo && <LogoTile rect={plan.logo} />}
      </div>
    </div>
  );
}

export default PostLayer;
