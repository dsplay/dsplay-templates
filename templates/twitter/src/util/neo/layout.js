// Boxes of every element, in rem of the design screen (spec twitter-neo + redes-sociais-neo-base, section 5).
// 1 rem = 10 px on the design screen. { x, y, w, h } arrays are [x, y, w, h]. The card margin (6 rem; 3 on the wide) holds
// the shadow reach (2 rem) plus 4 rem of air. The H and V bars are laid out in sass (flat, no relief).
import { textEm, fitOneLine } from '../fit';

export const QR_PADDING = 2; // rem of white around the QR canvas (its quiet zone)

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

export const inset = ([x, y, w, h], d) => [x + d, y + d, w - 2 * d, h - 2 * d];

const SETS = {
  land: {
    card: [6, 6, 180, 96], x0: 14, x1: 178, top: 14, headerH: 16, gap: 2, avatar: 12, sealD: 9, qr: 24, footerTop: 70, footerH: 24,
    well: [80, 80], name: 4.8, handle: 3.6, chipH: 9, chipIcon: 4.4, chipNum: 4.0, dateBase: 3.6,
  },
  port: {
    card: [6, 6, 96, 180], x0: 14, x1: 94, top: 14, headerH: 12, gap: 6, avatar: 12, sealD: 9, qr: 24, footerTop: 154, footerH: 24,
    well: [80, 80], name: 4.6, handle: 3.4, chipH: 9, chipIcon: 4.4, chipNum: 4.0, dateBase: 3.6,
  },
  sq: {
    card: [6, 6, 96, 96], x0: 12, x1: 96, top: 12, headerH: 12, gap: 4, avatar: 10, sealD: 8, qr: 22, footerTop: 74, footerH: 22,
    well: [40, 40], name: 4.4, handle: 3.4, chipH: 8, chipIcon: 3.8, chipNum: 3.6, dateBase: 3.4,
  },
  wide: {
    card: [3, 3, 186, 42], x0: 9, x1: 150, top: 9, avatar: 9, qr: 24, well: [30, 30],
    name: 4.2, handle: 3.4, chipH: 8, chipIcon: 3.6, chipNum: 3.4, dateBase: 3.0,
  },
};

export const chipWidth = (label, S) => 3.6 + S.chipIcon + 1.4 + textEm(label, true) * S.chipNum;

/** Chips that fit `room` rem, most important first (likes, then reposts): the last ones fall first. */
function placeChips(chips, S, x, y, room, align) {
  const kept = [];
  let used = 0;
  chips.forEach((chip) => {
    const w = chipWidth(chip.label, S);
    const next = used + (kept.length ? 2 : 0) + w;
    if (next <= room) {
      kept.push({ ...chip, w });
      used = next;
    }
  });
  let cx = align === 'right' ? x + room - used : x;
  return kept.map((chip) => {
    const rect = [cx, y, chip.w, S.chipH];
    cx += chip.w + 2;
    return { kind: chip.kind, label: chip.label, rect };
  });
}

// the date: one line when it fits in [min, base]; else two lines (day / hour) when `twoLines`; else dropped
function placeDate(label, S, rect, twoLines) {
  if (!label) {
    return null;
  }
  const one = fitOneLine(label, { width: rect[2], base: S.dateBase, min: 3.0 });
  if (one.fits) {
    return { rect, size: one.size, lines: 1, text: label };
  }
  if (twoLines) {
    return { rect: [rect[0], rect[1], rect[2], 7.4], size: 3.0, lines: 2, text: label };
  }
  return null;
}

function standard(set, o) {
  const S = SETS[set];
  const side = set === 'land' || set === 'sq';
  const hasHeader = o.hasUser;
  const seal = o.showSeal;
  const plan = { set, card: S.card, S };

  // header + seal
  const topUsed = hasHeader ? S.headerH : (seal ? S.sealD : 0);
  const contentTop = S.top + (topUsed ? topUsed + S.gap : 0);
  const sealRect = [S.x1 - S.sealD, S.top, S.sealD, S.sealD];
  plan.seal = seal ? sealRect : null;

  // footer
  const logoOk = o.showLogo && set !== 'sq';
  const anyFooter = o.showQr || o.dateLabel || o.chips.length || logoOk;
  const fTop = S.footerTop;
  const footerBottom = fTop + S.footerH;

  // column and media
  let colX = S.x0;
  let colW = S.x1 - S.x0;
  if (o.hasMedia && side) {
    colX = S.x0 + S.well[0] + (set === 'land' ? 10 : 6);
    colW = S.x1 - colX;
  }
  const mediaTop = set === 'land' ? S.top : contentTop;

  if (hasHeader) {
    const hx = set === 'land' ? colX : S.x0;
    const hw = set === 'land' ? colW : S.x1 - S.x0;
    plan.avatar = [hx, S.top, S.avatar, S.avatar];
    const nx = hx + S.avatar + (set === 'land' ? 4 : 4);
    plan.name = { rect: [nx, S.top, hx + hw - nx - (seal ? S.sealD + 3 : 0), S.headerH], size: S.name, handleSize: S.handle, lines: set === 'land' ? 2 : 1 };
  }

  // text band and well
  const textTop = side ? (hasHeader ? contentTop : (seal ? S.top + S.sealD + 3 : S.top)) : null;
  const textBottom = anyFooter ? fTop - (set === 'land' ? 4 : 6) : (side ? S.card[1] + S.card[3] - 8 : footerBottom);
  if (o.hasMedia) {
    if (side) {
      const wellH = o.hasText ? S.well[1] : S.well[1];
      plan.well = { kind: 'media', rect: [S.x0, mediaTop, S.well[0], wellH] };
      if (!o.hasText && set === 'sq') {
        plan.well.rect = [S.x0, mediaTop, S.x1 - S.x0, S.well[1]];
      }
      plan.textRect = o.hasText && set === 'land' ? [colX, textTop, colW, textBottom - textTop] : null;
      if (o.hasText && set === 'sq') {
        plan.textRect = [colX, mediaTop, colW, S.well[1]];
      }
    } else {
      const textH = 30;
      const wellH = o.hasText ? S.well[1] : textBottom - mediaTop;
      plan.well = { kind: 'media', rect: [S.x0, mediaTop, S.well[0], wellH] };
      plan.textRect = o.hasText ? [S.x0, mediaTop + S.well[1] + 6, S.x1 - S.x0, textH] : null;
    }
  } else if (o.hasText) {
    // text only: a wide text well in the middle (padding 3 rem), the media well is gone
    const top = side ? (set === 'sq' ? mediaTop : textTop) : mediaTop;
    const bottom = side ? (set === 'sq' ? mediaTop + S.well[1] + 4 : textBottom) : textBottom;
    plan.well = { kind: 'text', rect: [S.x0, top, S.x1 - S.x0, bottom - top] };
    plan.textRect = inset(plan.well.rect, 3);
    plan.wideText = true;
  }

  // footer
  if (anyFooter) {
    const fx = set === 'land' && o.hasMedia ? colX : S.x0;
    if (o.showQr) {
      plan.qr = [fx, fTop, S.qr, S.qr];
    }
    const rx = fx + (o.showQr ? S.qr + 4 : 0);
    const rw = S.x1 - rx;
    let logo = logoOk ? [S.x1 - 14, fTop, 14, 7] : null;
    let date = null;
    if (o.dateLabel) {
      const room = (l) => [rx, fTop + 0.5, rw - (l ? 16 : 0), 5];
      date = placeDate(o.dateLabel, S, room(logo), false);
      if (!date && logo) {
        logo = null;
        date = placeDate(o.dateLabel, S, room(null), false);
      }
    }
    plan.logo = logo;
    plan.date = date;
    const chipsY = fTop + (set === 'sq' ? 12 : 12);
    plan.chips = placeChips(o.chips, S, rx, chipsY, rw, 'left');
    if (!date && !plan.chips.length && !o.showQr && !logo) {
      plan.qr = null;
    }
    // text-less post on the landscape: the right column (header + footer) is centered beside the well
    if (set === 'land' && o.hasMedia && !o.hasText) {
      const total = (hasHeader ? S.headerH + 6 : 0) + S.footerH;
      const start = S.top + (S.well[1] - total) / 2;
      const shift = start - S.top;
      const down = (rect) => (rect ? [rect[0], rect[1] + shift, rect[2], rect[3]] : rect);
      if (plan.avatar) plan.avatar = down(plan.avatar);
      if (plan.name) plan.name = { ...plan.name, rect: down(plan.name.rect) };
      const footShift = start + (hasHeader ? S.headerH + 6 : 0) - fTop;
      const downF = (rect) => (rect ? [rect[0], rect[1] + footShift, rect[2], rect[3]] : rect);
      plan.qr = downF(plan.qr);
      plan.logo = downF(plan.logo);
      if (plan.date) plan.date = { ...plan.date, rect: downF(plan.date.rect) };
      plan.chips = plan.chips.map((c) => ({ ...c, rect: downF(c.rect) }));
    }
  } else {
    plan.chips = [];
  }
  return plan;
}

function wide(o) {
  const S = SETS.wide;
  const plan = { set: 'wide', card: S.card, S };
  const colX = o.hasMedia ? 46 : S.x0;
  const colEnd = S.x1;
  if (o.hasMedia) {
    plan.well = { kind: 'media', rect: [S.x0, 9, 30, 30] };
  }
  // the seal becomes a flat glyph of 5 rem at the end of line 1
  const line1 = o.hasUser || o.chips.length || o.showSeal;
  let chipsLeft = colEnd;
  if (o.showSeal) {
    plan.seal = [colEnd - 5, 12, 5, 5];
    chipsLeft = colEnd - 8;
  }
  plan.sealFlat = true;
  const chips = placeChips(o.chips, S, 0, 10, 48, 'left');
  const chipsW = chips.length ? chips[chips.length - 1].rect[0] + chips[chips.length - 1].rect[2] : 0;
  plan.chips = chips.map((c) => ({ ...c, rect: [chipsLeft - chipsW + c.rect[0], 10, c.rect[2], c.rect[3]] }));
  if (o.hasUser) {
    plan.avatar = [colX, 9, S.avatar, S.avatar];
    const nx = colX + S.avatar + 2;
    plan.name = { rect: [nx, 9, chipsLeft - (chipsW ? chipsW + 3 : 0) - nx, 10], size: S.name, handleSize: S.handle, lines: 1, inline: true };
  }
  const tTop = line1 ? 22 : 9;
  const tRect = [colX, tTop, colEnd - colX, 39 - tTop];
  if (o.hasText) {
    if (o.hasMedia) {
      plan.textRect = tRect;
    } else {
      plan.well = { kind: 'text', rect: [S.x0, tTop - 1, colEnd - S.x0, 40 - tTop] };
      plan.textRect = inset(plan.well.rect, 3);
      plan.wideText = true;
    }
  }
  if (o.showQr) {
    plan.qr = [159, 9, 24, 24];
  }
  if (o.dateLabel) {
    const top = o.showQr ? 34 : 14;
    plan.date = placeDate(o.dateLabel, S, [159, top, 24, 4], true);
  }
  plan.logo = null;
  return plan;
}

/**
 * @param {string} set 'land' | 'port' | 'sq' | 'wide'
 * @param {{ hasMedia: boolean, hasText: boolean, hasUser: boolean, showSeal: boolean, showQr: boolean, showLogo: boolean,
 *   dateLabel: string, chips: { kind: string, label: string }[] }} o
 */
export default function planFor(set, o) {
  return set === 'wide' ? wide(o) : standard(set, o);
}
