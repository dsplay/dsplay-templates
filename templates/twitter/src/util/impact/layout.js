// Boxes of every block and element, in rem of the design screen (spec twitter-impact + redes-sociais-impact-base, section 5).
// 1 rem = 10 px on the design screen. Rects are [x, y, w, h]. A block is a white box with an ink border and a hard shadow
// (`shadow`: 'xl' 1.2 rem, 'md' 0.8, 'sm' 0.4). The H and V bars are laid out in sass (flat plate, no shadow).
import { textEm, fitOneLine } from '../fit';

export const QR_PADDING = 2; // rem of white around the QR canvas (its quiet zone)

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

export const inset = ([x, y, w, h], d) => [x + d, y + d, w - 2 * d, h - 2 * d];

export const SHADOW = { xl: 1.2, md: 0.8, sm: 0.4 };

const SETS = {
  land: {
    x0: 8, x1: 182, top: 9, bottom: 99, headerH: 18, footerH: 24, footerTop: 76, mediaW: 90, mediaH: 90, mediaBorder: 1.0, mediaShadow: 'xl',
    avatar: 14, tile: 10, name: 5.0, handle: 3.4, qr: 20, metricIcon: 4.4, metricNum: 4.0, dateBase: 3.4, textBase: [5.0, 4.5], textLines: 5,
  },
  port: {
    x0: 8, x1: 98, top: 8, bottom: 186, headerH: 18, footerH: 24, footerTop: 162, mediaW: 90, mediaH: 90, mediaBorder: 1.0, mediaShadow: 'xl',
    avatar: 14, tile: 10, name: 5.0, handle: 3.4, qr: 20, metricIcon: 4.4, metricNum: 4.0, dateBase: 3.4, textBase: [5.0, 4.5], textLines: 4,
  },
  sq: {
    x0: 8, x1: 98, top: 8, bottom: 102, headerH: 12, footerH: 24, footerTop: 78, mediaW: 46, mediaH: 46, mediaBorder: 0.6, mediaShadow: 'md',
    avatar: 10, tile: 8, name: 4.4, handle: 3.4, qr: 20, metricIcon: 3.8, metricNum: 3.6, dateBase: 3.4, textBase: [4.2, 4.0], textLines: 7,
  },
};

const metricWidth = (label, S) => S.metricIcon + 1.2 + textEm(label, true, true) * S.metricNum;

/** Metrics that fit `room` rem, most important first (likes, then reposts): the last ones fall first. */
function placeMetrics(metrics, S, x, y, room) {
  const kept = [];
  let used = 0;
  metrics.forEach((metric) => {
    const w = metricWidth(metric.label, S);
    const next = used + (kept.length ? 4 : 0) + w;
    if (next <= room) {
      kept.push({ ...metric, w });
      used = next;
    }
  });
  let cx = x;
  return kept.map((metric) => {
    const rect = [cx, y, metric.w, S.metricIcon + 1.2];
    cx += metric.w + 4;
    return { kind: metric.kind, label: metric.label, rect };
  });
}

function placeDate(label, S, rect, twoLines) {
  if (!label) {
    return null;
  }
  const one = fitOneLine(label, { width: rect[2], base: S.dateBase, min: 3.0, bold: true });
  if (one.fits) {
    return { rect, size: one.size, lines: 1, text: label };
  }
  return twoLines ? { rect: [rect[0], rect[1], rect[2], 7.4], size: 3.0, lines: 2, text: label } : null;
}

// the footer block: QR tile on the left, date + logo on the first line, metrics on the second
function footer(S, o, rect, withLogo) {
  const [bx, by, bw] = rect;
  const out = {};
  if (o.showQr) {
    out.qr = [bx + 2, by + 2, S.qr, S.qr];
  }
  const rx = bx + 2 + (o.showQr ? S.qr + 3 : 0);
  const room = bx + bw - 2 - rx;
  let logo = withLogo && o.showLogo ? [bx + bw - 2 - 14, by + 2, 14, 7] : null;
  let date = null;
  if (o.dateLabel) {
    const line = (l) => [rx, by + 3, room - (l ? 16 : 0), 5];
    date = placeDate(o.dateLabel, S, line(logo), false);
    if (!date && logo) {
      logo = null;
      date = placeDate(o.dateLabel, S, line(null), false);
    }
  }
  out.logo = logo;
  out.date = date;
  out.metrics = placeMetrics(o.metrics, S, rx, by + 12.5, room);
  return out;
}

function standard(set, o) {
  const S = SETS[set];
  const plan = { set, S };
  const hasFooter = o.showQr || Boolean(o.dateLabel) || o.metrics.length > 0 || (o.showLogo && set !== 'sq');
  const side = set === 'land' || set === 'sq';
  const headerTop = S.top;
  const headerBottom = o.hasUser ? headerTop + S.headerH : headerTop;
  const bodyTop = o.hasUser ? headerBottom + (set === 'land' ? 6 : 6) : S.top;
  const footerTop = hasFooter ? S.footerTop : S.bottom;
  const bodyBottom = hasFooter ? footerTop - 6 : S.bottom;

  if (o.hasUser) {
    // land: the header is only over the right column; the others span the content
    const spansColumn = set === 'land' && o.hasMedia;
    const hx = spansColumn ? 108 : S.x0;
    const hw = (set === 'land' ? S.x1 : S.x1) - hx;
    plan.header = { rect: [hx, headerTop, hw, S.headerH], shadow: 'sm' };
    const pad = set === 'sq' ? 1.2 : 2;
    plan.avatar = [hx + pad, headerTop + (S.headerH - S.avatar) / 2, S.avatar, S.avatar];
    plan.tile = o.showSeal ? [hx + hw - pad - S.tile, headerTop + (S.headerH - S.tile) / 2, S.tile, S.tile] : null;
    const nx = hx + pad + S.avatar + 3;
    const nw = hx + hw - pad - (plan.tile ? S.tile + 3 : 0) - nx;
    plan.name = { rect: [nx, headerTop, nw, S.headerH], size: S.name, handleSize: S.handle, lines: set === 'sq' ? 1 : 2 };
  } else if (o.showSeal) {
    // no user: the network tile stays alone, on a small block at the top right
    const t = set === 'sq' ? 8 : 10;
    plan.tile = [S.x1 - t - 1.2, S.top, t, t];
  }
  if (plan.tile) {
    plan.tileBlock = true;
  }

  let colX = S.x0;
  let colW = S.x1 - S.x0;
  const mediaTop = set === 'land' ? S.top : bodyTop;
  if (o.hasMedia) {
    const mediaH = o.hasText || side ? S.mediaH : bodyBottom - mediaTop;
    plan.media = { rect: [S.x0, mediaTop, S.mediaW, mediaH], border: S.mediaBorder, shadow: S.mediaShadow };
    if (!o.hasText && set === 'sq') {
      plan.media.rect = [S.x0, mediaTop, S.x1 - S.x0, S.mediaH];
    }
    if (side) {
      colX = S.x0 + S.mediaW + (set === 'land' ? 10 : 8);
      colW = S.x1 - colX;
    }
  }

  // text block
  if (o.hasText) {
    let rect;
    if (!o.hasMedia) {
      rect = [S.x0, set === 'land' || set === 'sq' ? bodyTop : bodyTop, S.x1 - S.x0, bodyBottom - bodyTop];
      if (set === 'sq') {
        rect[3] = mediaTop + S.mediaH + 0 - bodyTop;
      }
      plan.wideText = true;
    } else if (set === 'land') {
      rect = [colX, bodyTop, colW, bodyBottom - bodyTop];
    } else if (set === 'sq') {
      rect = [colX, mediaTop, colW, S.mediaH];
    } else {
      rect = [S.x0, mediaTop + S.mediaH + 6, S.x1 - S.x0, bodyBottom - (mediaTop + S.mediaH + 6)];
    }
    plan.text = { rect, shadow: 'md' };
    plan.textRect = inset(rect, 2);
  }

  if (hasFooter) {
    const fx = set === 'land' && o.hasMedia ? 108 : S.x0;
    const rect = [fx, footerTop, S.x1 - fx, S.footerH];
    plan.footer = { rect, shadow: 'md' };
    Object.assign(plan, footer(S, o, rect, set !== 'sq'));
  } else {
    plan.metrics = [];
  }

  // text-less post on the landscape: header + footer are centered beside the media
  if (set === 'land' && o.hasMedia && !o.hasText) {
    const total = (o.hasUser ? S.headerH + 6 : 0) + (hasFooter ? S.footerH : 0);
    const start = S.top + (S.mediaH - total) / 2;
    const dy = (rect, by) => (rect ? [rect[0], rect[1] + by, rect[2], rect[3]] : rect);
    const hShift = start - S.top;
    const fShift = start + (o.hasUser ? S.headerH + 6 : 0) - S.footerTop;
    if (plan.header) {
      plan.header.rect = dy(plan.header.rect, hShift);
      plan.avatar = dy(plan.avatar, hShift);
      plan.tile = dy(plan.tile, hShift);
      plan.name.rect = dy(plan.name.rect, hShift);
    }
    if (plan.footer) {
      plan.footer.rect = dy(plan.footer.rect, fShift);
      plan.qr = dy(plan.qr, fShift);
      plan.logo = dy(plan.logo, fShift);
      if (plan.date) plan.date = { ...plan.date, rect: dy(plan.date.rect, fShift) };
      plan.metrics = plan.metrics.map((m) => ({ ...m, rect: dy(m.rect, fShift) }));
    }
  }
  return plan;
}

function wide(o) {
  const S = { ...SETS.sq, avatar: 8, tile: 8, name: 4.0, handle: 3.4, metricIcon: 3.6, metricNum: 3.4, dateBase: 3.0, qr: 20, textLines: 2 };
  const plan = { set: 'wide', S };
  const colX = o.hasMedia ? 48 : 7;
  const colEnd = 150;
  if (o.hasMedia) {
    plan.media = { rect: [7, 7, 34, 34], border: 0.6, shadow: 'md' };
  }
  const line1 = o.hasUser || o.metrics.length || o.showSeal;
  if (o.hasText || line1) {
    plan.text = { rect: [colX, 7, colEnd - colX, 34], shadow: 'md' };
  }
  let right = colEnd - 2;
  if (o.showSeal) {
    plan.tile = [right - 8, 9, 8, 8];
    right -= 11;
  }
  const metrics = placeMetrics(o.metrics, S, 0, 10.5, 44);
  const mW = metrics.length ? metrics[metrics.length - 1].rect[0] + metrics[metrics.length - 1].rect[2] : 0;
  plan.metrics = metrics.map((m) => ({ ...m, rect: [right - mW + m.rect[0], 10.5, m.rect[2], m.rect[3]] }));
  if (mW) {
    right -= mW + 3;
  }
  if (o.hasUser) {
    plan.avatar = [colX + 2, 9, 8, 8];
    const nx = colX + 2 + 8 + 3;
    plan.name = { rect: [nx, 9, right - nx, 8], size: S.name, handleSize: S.handle, lines: 1, inline: true };
  }
  if (o.hasText) {
    const top = line1 ? 20 : 9;
    plan.textRect = [colX + 2, top, colEnd - colX - 4, 39 - top];
    plan.wideText = !o.hasMedia;
  }
  if (o.showQr || o.dateLabel) {
    plan.footer = { rect: [157, 7, 28, 34], shadow: 'md' };
    if (o.showQr) {
      plan.qr = [160, 8.6, 22, 22];
    }
    if (o.dateLabel) {
      plan.date = placeDate(o.dateLabel, S, [159.5, o.showQr ? 31.4 : 14, 24, 4], true);
    }
  }
  plan.logo = null;
  return plan;
}

/**
 * @param {string} set 'land' | 'port' | 'sq' | 'wide'
 * @param {{ hasMedia: boolean, hasText: boolean, hasUser: boolean, showSeal: boolean, showQr: boolean, showLogo: boolean,
 *   dateLabel: string, metrics: { kind: string, label: string }[] }} o
 */
export default function planFor(set, o) {
  return set === 'wide' ? wide(o) : standard(set, o);
}
