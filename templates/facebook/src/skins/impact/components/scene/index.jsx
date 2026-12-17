import { useView } from '../../../../hooks/view-context';
import { plan as planOf, box } from '../../layout';
import { mediaOf, metricsOf, cleanText } from '../../../../util/post';
import dateLabel from '../../../../util/date';
import Block from '../block';
import Header, { NameBlock, NetworkTile } from '../header';
import Avatar from '../avatar';
import MediaBlock from '../media';
import PostBlock from '../post-text';
import QrTile from '../qr-tile';
import Info from '../info';
import Metrics from '../metrics';

const blk = (enter, i) => `blk${enter ? ` fade-in d${i}` : ''}`;

/** One post in the block formats (landscape, portrait, square, wide): header, media, text and footer blocks on the plate. */
function Scene({ post, user, enter }) {
  const { stage, settings, locale } = useView();
  const { set } = stage;
  const items = mediaOf(post);
  const text = cleanText(post.text);
  const showUser = Boolean(settings.showUser && user && (user.name || user.username));
  const p = planOf(set, { media: items.length > 0, text: Boolean(text), user: showUser });
  const metrics = settings.showMetrics ? metricsOf(post) : [];
  const link = post.link ? String(post.link) : '';
  const wide = set === 'wide';
  const sizes = p.sizes;
  const textOnly = !p.media;
  const cfg = textOnly
    ? { base: sizes.textOnly, min: sizes.textMin, lines: sizes.textOnlyLines }
    : { base: sizes.text, min: sizes.textMin, lines: sizes.textLines };
  const showQr = Boolean(settings.showQrCode && link);
  const date = wide && settings.showDate ? dateLabel(post.created, locale, 'date') : '';

  // footer: the QR on the left, the info takes the rest (all of it when the QR is off)
  let info = p.info;
  if (!wide && !showQr) {
    info = [p.qr[0], p.info[1], p.info[0] + p.info[2] - p.qr[0], p.info[3]];
  }

  return (
    <div className="scene">
      <div className={blk(enter, 0)}>
        {!wide && p.header && (
          <>
            <Block rect={p.header} shadow="s" />
            <Header p={p} user={showUser ? user : null} />
          </>
        )}
      </div>
      <div className={blk(enter, 1)}>
        {p.media && <MediaBlock key={post.id || post.link} rect={p.media} border={p.mediaBorder} shadow={p.mediaShadow} items={items} />}
      </div>
      <div className={blk(enter, 2)}>
        {wide ? (
          <>
            <Block rect={p.textBlock || p.text} shadow="m" />
            {showUser && <Avatar rect={p.avatar} user={user} />}
            {showUser && <NameBlock rect={p.name} user={user} sizes={sizes} inline />}
            {metrics.length > 0 && (
              <div style={box(p.metrics)}><Metrics metrics={metrics} width={p.metrics[2]} size={3.6} align="end" /></div>
            )}
            <NetworkTile rect={p.tile} />
            {text && <PostBlock rect={p.body} text={text} cfg={cfg} shadow="none" border={0} padding={0} />}
          </>
        ) : (
          p.textBlock && <PostBlock rect={p.textBlock} text={text} cfg={cfg} />
        )}
      </div>
      <div className={blk(enter, 3)}>
        {wide ? (
          <>
            <Block rect={p.footer} shadow="m" />
            {showQr && <QrTile rect={p.qr} qrRem={p.qrSize} link={link} />}
            {date && <div className="wide-date" style={box(p.dateBox)}>{date}</div>}
          </>
        ) : (
          <>
            <Block rect={p.footer} shadow="m" />
            {showQr && <QrTile rect={p.qr} qrRem={p.qrSize} link={link} />}
            <Info rect={info} post={post} metrics={metrics} logo={p.logo} dateSize={sizes.date} />
          </>
        )}
      </div>
    </div>
  );
}

export default Scene;
