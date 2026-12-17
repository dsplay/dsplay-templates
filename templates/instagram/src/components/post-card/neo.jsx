import { useView } from '../../hooks/view-context';
import usePostMedia from '../../hooks/use-post-media';
import { reliefShadow } from '../../util/theme';
import { LAYOUT, box } from '../../util/layout-neo';
import formatDate from '../../util/date';
import { textEm } from '../../util/fit';
import Header from '../header';
import Seal from '../seal';
import Chips from '../chips';
import Caption from '../caption';
import MediaWell, { PERIOD } from '../media-well';
import QrTile from '../qr-tile';
import LogoTile from '../logo-tile';
import { InstagramIcon } from '../icons';
import './neo.sass';

const GAP = 3; // rem between the QR tile and the rest of the footer

/** One post on the card (land, port, sq, wide). The card itself is static: only these blocks fade in. */
function PostCard({ post, user, duration, locale }) {
  const {
    stage, theme, settings,
  } = useView();
  const L = LAYOUT[stage.set];
  const wide = stage.set === 'wide';
  const { items, fail } = usePostMedia(post);
  const hasMedia = items.length > 0;
  const text = String(post.text == null ? '' : post.text).trim();
  const link = post.link ? String(post.link) : '';
  const showQr = settings.showQrCode && Boolean(link);
  const showMetrics = settings.showMetrics;
  const showUser = settings.showUser && Boolean(user);
  const period = Math.max(2000, Math.min(PERIOD, Math.floor((duration || PERIOD) / Math.max(1, items.length))));

  const footerRect = hasMedia ? L.footer : L.plainFooter;
  // the date with its time when it fits the room left beside the logo; the date alone otherwise
  const dateRoom = wide ? footerRect[2] : footerRect[2] - (showQr ? L.qr + GAP : 0) - (settings.showLogo && L.logo ? L.logo[0] + 2 : 0);
  const fullDate = settings.showDate ? formatDate(post.created, locale, false) : '';
  const fits = (value) => textEm(value, false) * L.sizes.date * 1.06 <= dateRoom;
  const shortDate = settings.showDate ? formatDate(post.created, locale, true) : '';
  const dateText = fullDate && fits(fullDate) ? fullDate : shortDate;
  const textRect = hasMedia ? L.text : L.plainWell;
  const [max, min] = hasMedia ? L.sizes.text : L.sizes.plain;
  const inner = hasMedia ? 0 : 3;

  const glyph = settings.showNetworkIcon && (
    <div className="flat-glyph" style={{ width: '5rem', height: '5rem' }}>
      <InstagramIcon color={theme.accentText} label="Instagram" />
    </div>
  );
  const headerChips = showMetrics && (
    <Chips post={post} room={(hasMedia ? L.header[2] : L.plainHeader[2]) - 9 - 36} size={4.0} />
  );

  // wide: the room of the name column = the header minus avatar, chips and glyph (each with its margin)
  const wideRoom = (hasMedia ? L.header[2] : L.plainHeader[2]) - L.sizes.avatar - 3 - (showMetrics ? 48 : 0) - (settings.showNetworkIcon ? 8 : 0) - 3;

  let footer = null;
  if (wide) {
    footer = (showQr || dateText) && (
      <div className="footer wide-foot block" style={box(footerRect)}>
        {showQr && <QrTile link={link} tile={L.qr} code={L.qrCode} />}
        {dateText && <div className="date" style={{ color: theme.muted, fontSize: `${L.sizes.date}rem` }}>{dateText}</div>}
      </div>
    );
  } else {
    const roomRight = footerRect[2] - (showQr ? L.qr + GAP : 0);
    const logo = <LogoTile size={L.logo} />;
    const hasLogo = settings.showLogo && Boolean(L.logo);
    const top = dateText || hasLogo;
    const rows = (top ? 1 : 0) + (showMetrics ? 1 : 0);
    footer = (showQr || rows > 0) && (
      <div className="footer block" style={box(footerRect)}>
        {showQr && <QrTile link={link} tile={L.qr} code={L.qrCode} />}
        {rows > 0 && (
          <div className={`foot-right rows-${rows}`} style={{ marginLeft: showQr ? `${GAP}rem` : 0 }}>
            {top && (
              <div className="row-top">
                {dateText && <div className="date" style={{ color: theme.muted, fontSize: `${L.sizes.date}rem` }}>{dateText}</div>}
                {logo}
              </div>
            )}
            {showMetrics && <Chips post={post} room={roomRight} size={4.0} />}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="blocks">
      {showUser && (
        <div className="block" style={box(hasMedia ? L.header : L.plainHeader)}>
          <Header user={user} sizes={L.sizes} inline={wide} room={wideRoom}>
            {wide && headerChips}
            {wide && glyph}
          </Header>
        </div>
      )}
      {!wide && settings.showNetworkIcon && L.seal && <div className="block"><Seal rect={L.seal} /></div>}
      {wide && !showUser && glyph && <div className="block abs-glyph">{glyph}</div>}
      {hasMedia && (
        <div className="block"><MediaWell rect={L.well} items={items} period={period} onFail={fail} /></div>
      )}
      {text && (
        <div
          className="block text-block"
          style={{
            ...box(textRect),
            ...(hasMedia ? {} : { backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset'), borderRadius: '2rem' }),
          }}
        >
          <div className="text-inner" style={{ left: `${inner}rem`, right: `${inner}rem`, top: `${inner}rem`, bottom: `${inner}rem` }}>
            <Caption text={text} height={textRect[3] - inner * 2} max={max} min={min} align={hasMedia ? 'top' : 'center'} />
          </div>
        </div>
      )}
      {footer}
    </div>
  );
}

export default PostCard;
