import { useView } from '../../../../hooks/view-context';
import { plan as planOf, box } from '../../layout';
import { mediaOf, metricsOf, cleanText } from '../../../../util/post';
import dateLabel from '../../../../util/date';
import Avatar from '../avatar';
import Name from '../name';
import Seal from '../seal';
import MediaWell from '../media';
import PostText from '../post-text';
import QrTile from '../qr-tile';
import Info from '../info';
import Chips from '../chips';

const blk = (enter, i) => `blk${enter ? ` fade-in d${i}` : ''}`;

/** One post in the card formats (landscape, portrait, square, wide): header, media well, text, footer. */
function Scene({ post, user, enter }) {
  const { theme, stage, settings, locale } = useView();
  const set = stage.set;
  const items = mediaOf(post);
  const text = cleanText(post.text);
  const showUser = settings.showUser && user && (user.name || user.username);
  const p = planOf(set, { media: items.length > 0, text: Boolean(text), user: Boolean(showUser) });
  const metrics = settings.showMetrics ? metricsOf(post) : [];
  const link = post.link ? String(post.link) : '';
  const wide = set === 'wide';
  const sizes = p.sizes;
  const noMedia = !p.well;
  const cfg = noMedia
    ? { base: sizes.textNoMedia, min: sizes.textMin, lines: sizes.textNoMediaLines }
    : { base: sizes.text, min: sizes.textMin, lines: sizes.textLines };
  const panel = p.textWell && settings.showTextPanel;
  const showQr = settings.showQrCode && link;

  // the footer area: the QR on the left, the info takes the rest (all of it when the QR is off)
  let info = p.info;
  if (!showQr) {
    info = wide ? p.info : [p.qr[0], p.info[1], p.info[0] + p.info[2] - p.qr[0], p.info[3]];
  }
  const dateWide = wide && settings.showDate ? dateLabel(post.created, locale, 'date') : '';

  return (
    <div className="scene">
      <div className={blk(enter, 0)}>
        {showUser && <Avatar rect={p.avatar} user={user} />}
        {showUser && <Name rect={p.name} user={user} sizes={sizes} inline={wide} />}
        <Seal rect={p.seal} flat={wide} />
        {wide && metrics.length > 0 && (
          <div style={box(p.info)}><Chips metrics={metrics} width={p.info[2]} height={8} align="end" /></div>
        )}
      </div>
      <div className={blk(enter, 1)}>
        {p.well && <MediaWell key={post.id || post.link} rect={p.well} items={items} />}
      </div>
      <div className={blk(enter, 2)}>
        {p.text && (
          <PostText
            rect={p.text}
            text={text}
            cfg={cfg}
            well={panel}
            padding={noMedia ? 3 : undefined}
            center={panel}
          />
        )}
      </div>
      <div className={blk(enter, 3)}>
        {showQr && <QrTile rect={p.qr} link={link} />}
        {!wide && <Info rect={info} post={post} metrics={metrics} logo={p.logo} />}
        {dateWide && (
          <div className="wide-date" style={{ ...box(p.dateBox), color: theme.muted }}>{dateWide}</div>
        )}
      </div>
    </div>
  );
}

export default Scene;
