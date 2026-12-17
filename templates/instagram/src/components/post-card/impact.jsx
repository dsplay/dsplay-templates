import { useView } from '../../hooks/view-context';
import usePostMedia from '../../hooks/use-post-media';
import {
  INK, PAPER,
} from '../../util/plate';
import {
  LAYOUT, SHADOW, box,
} from '../../util/layout-impact';
import formatDate from '../../util/date';
import { textEm } from '../../util/fit';
import Header from '../header';
import Seal from '../seal';
import Chips from '../chips';
import Caption from '../caption';
import MediaWell, { PERIOD } from '../media-well';
import QrTile from '../qr-tile';
import LogoTile from '../logo-tile';
import './impact.sass';

const GAP = 3; // rem between the QR tile and the rest of the footer
const BLOCK = { border: '0.6rem solid #141414', backgroundColor: PAPER };

/** One post on the plate (land, port, sq, wide): blocks of paper with an ink border and a hard shadow. Only the blocks fade in. */
function PostCard({
  post, user, duration, locale,
}) {
  const { stage, settings } = useView();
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

  const headerRect = hasMedia ? L.header : L.plainHeader;
  const textRect = hasMedia ? L.text : L.plainText;
  const footerRect = hasMedia ? L.footer : L.plainFooter;
  const [maxSize, minSize] = hasMedia ? L.sizes.text : L.sizes.plain;

  // the date with its time when it fits the room left beside the logo; the date alone otherwise
  const hasLogo = settings.showLogo && Boolean(L.logo);
  const dateRoom = wide
    ? footerRect[2] - 1.2 - 2
    : footerRect[2] - 1.2 - 4 - (showQr ? L.qr + GAP : 0) - (hasLogo ? L.logo[0] + 2 : 0);
  const fullDate = settings.showDate ? formatDate(post.created, locale, false) : '';
  const shortDate = settings.showDate ? formatDate(post.created, locale, true) : '';
  const dateText = fullDate && textEm(fullDate, true) * L.sizes.date * 0.9 <= dateRoom ? fullDate : shortDate;

  const tile = settings.showNetworkIcon ? <Seal size={L.tile} /> : null;
  const metrics = showMetrics && <Chips post={post} room={wide ? 33 : footerRect[2] - 1.2 - 4 - (showQr ? L.qr + GAP : 0)} size={4.0} />;

  const headerBlock = !wide && showUser && (
    <div className="block" style={{ ...box(headerRect), ...BLOCK, boxShadow: SHADOW.small }}>
      <Header user={user} sizes={L.sizes} lines={stage.set === 'land' ? 2 : 1}>
        {tile}
      </Header>
    </div>
  );
  // without the user block the tile still marks the network, at the end of where the header would be
  const loneTile = !wide && !showUser && tile && (
    <div className="block" style={{ position: 'absolute', left: `${headerRect[0] + headerRect[2] - L.tile}rem`, top: `${headerRect[1]}rem` }}>
      {tile}
    </div>
  );

  let footer = null;
  if (wide) {
    footer = (showQr || dateText) && (
      <div className="block footer wide-foot" style={{ ...box(footerRect), ...BLOCK, boxShadow: SHADOW.medium }}>
        {showQr && <QrTile link={link} tile={L.qr} code={L.qrCode} />}
        {dateText && <div className="date" style={{ color: INK, fontSize: `${L.sizes.date}rem` }}>{dateText}</div>}
      </div>
    );
  } else {
    const rows = ((dateText || hasLogo) ? 1 : 0) + (showMetrics ? 1 : 0);
    footer = (showQr || rows > 0) && (
      <div className="block footer" style={{ ...box(footerRect), ...BLOCK, boxShadow: SHADOW.medium }}>
        {showQr && <QrTile link={link} tile={L.qr} code={L.qrCode} />}
        {rows > 0 && (
          <div className={`foot-right rows-${rows}`} style={{ marginLeft: showQr ? `${GAP}rem` : 0 }}>
            {(dateText || hasLogo) && (
              <div className="row-top">
                {dateText && <div className="date" style={{ color: INK, fontSize: `${L.sizes.date}rem` }}>{dateText}</div>}
                <LogoTile size={L.logo} />
              </div>
            )}
            {metrics}
          </div>
        )}
      </div>
    );
  }

  // wide: room of the name column = the text block's inner width minus avatar, metrics and tile (each with its margin)
  const wideRoom = textRect[2] - 1.2 - 4 - L.sizes.avatar - 3 - (showMetrics ? 31 : 0) - (tile ? 11 : 0) - 3;

  // wide: the text block also holds the user line (avatar, name, @user, metrics, network tile)
  const wideHeight = hasMedia ? 11 : 18.8;
  let textBlock = null;
  if (text || (wide && showUser)) {
    textBlock = (
      <div className="block text-block" style={{ ...box(textRect), ...BLOCK, boxShadow: SHADOW.medium }}>
        {wide ? (
          <div className="wide-text">
            {showUser && (
              <div className="wide-user" style={{ height: `${L.sizes.avatar}rem` }}>
                <Header user={user} sizes={L.sizes} inline room={wideRoom}>
                  {metrics}
                  {tile && <div className="wide-tile">{tile}</div>}
                </Header>
              </div>
            )}
            {text && (
              <div className="wide-caption" style={{ height: `${wideHeight}rem` }}>
                <Caption text={text} height={wideHeight} max={maxSize} min={minSize} />
              </div>
            )}
          </div>
        ) : (
          <div className="text-inner">
            <Caption text={text} height={textRect[3] - 1.2 - 4} max={maxSize} min={minSize} align={hasMedia ? 'top' : 'center'} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="blocks">
      {headerBlock}
      {loneTile}
      {hasMedia && <div className="block"><MediaWell set={stage.set} items={items} period={period} onFail={fail} /></div>}
      {(wide || text) && textBlock}
      {footer}
    </div>
  );
}

export default PostCard;
