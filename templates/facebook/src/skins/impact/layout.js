// Boxes of every block, in rem of the design screen (spec redes-sociais-impact-base, section 5 + facebook-impact). [x, y, w, h].
// Rule: >= 4 rem of air between blocks and from the screen edge, adding the offset of the hard shadow. H and V bars: sass.

export const TEXT_PADDING = 2.5; // rem between the border of a text block and the text

export const LAYOUT = {
  land: {
    media: [8, 9, 90, 90],
    mediaBorder: 1,
    mediaShadow: 'l',
    header: [108, 9, 74, 18],
    avatar: [111, 11, 14, 14],
    name: [128, 10, 38, 16],
    tile: [170, 13, 10, 10],
    text: [108, 33, 74, 37],
    footer: [108, 76, 74, 24],
    qr: [111, 78, 20, 20],
    qrSize: 16,
    info: [135, 78, 46, 20],
    logo: true,
    sizes: {
      name: 5, nameLines: 2, user: 3.4, text: 5, textMin: 4.5, textLines: 5, textOnly: 9, textOnlyLines: 5, date: 3.4,
    },
  },
  port: {
    media: [8, 32, 90, 90],
    mediaBorder: 1,
    mediaShadow: 'l',
    header: [8, 8, 90, 18],
    avatar: [11, 10, 14, 14],
    name: [28, 9, 56, 16],
    tile: [86, 12, 10, 10],
    text: [8, 128, 90, 28],
    footer: [8, 162, 90, 24],
    qr: [11, 164, 20, 20],
    qrSize: 16,
    info: [35, 164, 60, 20],
    logo: true,
    sizes: {
      name: 5, nameLines: 1, user: 3.4, text: 5, textMin: 4.5, textLines: 4, textOnly: 9, textOnlyLines: 5, date: 3.4,
    },
  },
  sq: {
    media: [8, 26, 46, 46],
    mediaBorder: 0.6,
    mediaShadow: 'm',
    header: [8, 8, 90, 12],
    avatar: [10, 9, 10, 10],
    name: [22, 8.5, 62, 11],
    tile: [88, 10, 8, 8],
    text: [62, 26, 36, 46],
    footer: [8, 78, 90, 24],
    qr: [11, 80, 20, 20],
    qrSize: 14,
    info: [35, 80, 60, 20],
    logo: false,
    sizes: {
      name: 4.4, nameLines: 1, user: 3.2, text: 4.2, textMin: 4, textLines: 7, textOnly: 9, textOnlyLines: 5, date: 3.4,
    },
  },
  wide: {
    media: [7, 7, 34, 34],
    mediaBorder: 0.6,
    mediaShadow: 'm',
    text: [48, 7, 102, 34],
    avatar: [50, 9, 8, 8],
    name: [60, 9, 50, 8],
    tile: [140, 9, 8, 8],
    metrics: [112, 9, 26, 8],
    body: [50, 19, 98, 20],
    footer: [157, 7, 28, 34],
    qr: [160, 9, 22, 22],
    qrSize: 16,
    dateBox: [158, 32.5, 26, 5],
    logo: false,
    sizes: {
      name: 4, nameLines: 1, user: 3, text: 4.4, textMin: 4.4, textLines: 2, textOnly: 6, textOnlyLines: 2, date: 3,
    },
  },
};

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

/** [x, y, w, h] moved inside by `pad` on every side. */
export const inset = ([x, y, w, h], pad) => [x + pad, y + pad, w - pad * 2, h - pad * 2];

const shift = (rect, dx) => [rect[0] + dx, rect[1], rect[2], rect[3]];

/**
 * The boxes of a post: the base of the format, changed by what the post has.
 * No picture: the media block is gone and the text block takes the width (header and footer stretch).
 * No text: the media block grows into the text slot (portrait, square); in landscape and wide the slot stays empty.
 * No user: no header block; text/media move up.
 */
export function plan(set, { media, text, user = true }) {
  const base = LAYOUT[set];
  const out = { ...base, media: base.media, textBlock: base.text };
  if (!media) {
    out.media = null;
    if (set === 'land') {
      out.header = [8, 9, 174, 18];
      out.avatar = [11, 11, 14, 14];
      out.name = [28, 10, 130, 16];
      out.tile = [170, 13, 10, 10];
      out.textBlock = [8, 33, 174, 37];
      out.footer = [8, 76, 174, 24];
      out.qr = [11, 78, 20, 20];
      out.info = [35, 78, 144, 20];
    } else if (set === 'port') {
      out.textBlock = [8, 32, 90, 124];
    } else if (set === 'sq') {
      out.textBlock = [8, 26, 90, 46];
    } else {
      const dx = -41;
      out.textBlock = [7, 7, 143, 34];
      out.avatar = shift(base.avatar, dx);
      out.name = [19, 9, 91, 8];
      out.tile = shift(base.tile, 0);
      out.metrics = [112, 9, 26, 8];
      out.body = [9, 19, 139, 20];
    }
  } else if (!text) {
    out.textBlock = null;
    if (set === 'port') {
      out.media = [8, 32, 90, 124];
    } else if (set === 'sq') {
      out.media = [8, 26, 90, 46];
    }
  }
  if (!user && set !== 'wide') {
    out.header = null;
    if (set === 'land') {
      out.textBlock = media ? out.textBlock && [108, 9, 74, 61] : [8, 9, 174, 61];
    } else if (set === 'port') {
      if (media) {
        out.media = text ? [8, 8, 90, 90] : [8, 8, 90, 148];
        out.textBlock = text ? [8, 104, 90, 52] : null;
      } else {
        out.textBlock = [8, 8, 90, 148];
      }
    } else if (media) {
      out.media = text ? [8, 8, 46, 64] : [8, 8, 90, 64];
      out.textBlock = text ? [62, 8, 36, 64] : null;
    } else {
      out.textBlock = [8, 8, 90, 64];
    }
  }
  return out;
}
