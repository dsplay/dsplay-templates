// Boxes of every element, in rem of the design screen (spec redes-sociais-neo-base, section 5 + facebook-neo). [x, y, w, h].
// The card margin (6 rem) holds the shadow reach (2 rem) plus 4 rem of air (3 rem on the wide). H and V bars: see sass.

export const QR_PADDING = 2; // rem of white around the QR (the quiet zone of the tile)
export const WELL_PADDING = 1.6; // rem between the media well edge and the picture
export const TEXT_PADDING = 2.5; // rem between a text well edge and the text (the inner shadow never crosses it)

export const LAYOUT = {
  land: {
    card: [6, 6, 180, 96],
    avatar: [104, 14, 12, 12],
    name: [120, 14, 44, 16],
    seal: [169, 14, 9, 9],
    well: [14, 14, 80, 80],
    wellNoText: [14, 14, 80, 80],
    text: [104, 32, 74, 34],
    textNoMedia: [14, 32, 164, 34],
    textPanel: true,
    qr: [104, 70, 24, 24],
    info: [132, 70, 46, 24],
    logo: true,
    sizes: {
      name: 4.8, nameLines: 2, user: 3.6, text: 5, textMin: 4.5, textLines: 6, textNoMedia: 9, textNoMediaLines: 5,
    },
  },
  port: {
    card: [6, 6, 96, 180],
    avatar: [14, 14, 12, 12],
    name: [30, 14, 52, 12],
    seal: [85, 14, 9, 9],
    well: [14, 32, 80, 80],
    wellNoText: [14, 32, 80, 116],
    text: [14, 118, 80, 30],
    textNoMedia: [14, 32, 80, 116],
    textPanel: true,
    qr: [14, 154, 24, 24],
    info: [42, 154, 52, 24],
    logo: true,
    sizes: {
      name: 4.6, nameLines: 1, user: 3.6, text: 5, textMin: 4.5, textLines: 5, textNoMedia: 9, textNoMediaLines: 5,
    },
  },
  sq: {
    card: [6, 6, 96, 96],
    avatar: [12, 12, 10, 10],
    name: [24, 12, 62, 12],
    seal: [88, 12, 8, 8],
    well: [12, 28, 40, 40],
    wellNoText: [12, 28, 84, 40],
    text: [58, 28, 38, 40],
    textNoMedia: [12, 28, 84, 40],
    textPanel: false,
    qr: [12, 74, 22, 22],
    info: [38, 74, 58, 22],
    logo: false,
    sizes: {
      name: 4.4, nameLines: 1, user: 3.4, text: 4.2, textMin: 4.0, textLines: 7, textNoMedia: 9, textNoMediaLines: 5,
    },
  },
  wide: {
    card: [3, 3, 186, 42],
    avatar: [46, 9, 9, 9],
    name: [58, 9, 50, 9],
    seal: [145, 9.5, 5, 5],
    well: [9, 9, 30, 30],
    wellNoText: [9, 9, 30, 30],
    text: [46, 22, 104, 17],
    textNoMedia: [9, 22, 141, 17],
    textPanel: false,
    qr: [159, 9, 24, 24],
    info: [110, 9, 32, 9],
    dateBox: [159, 34, 24, 4],
    logo: false,
    sizes: {
      name: 4.2, nameLines: 1, user: 3.4, text: 4.4, textMin: 4.4, textLines: 3, textNoMedia: 6, textNoMediaLines: 3,
    },
  },
};

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

/** [x, y, w, h] moved inside by `pad` on every side. */
export const inset = ([x, y, w, h], pad) => [x + pad, y + pad, w - pad * 2, h - pad * 2];

/**
 * The boxes of a post: the base of the format, changed by what the post has.
 * No picture: the well is gone and the text takes its place (header and footer move to the left edge).
 * No text: the well grows into the text slot (portrait and square; in landscape and wide the slot stays empty).
 */
export function plan(set, { media, text, user = true }) {
  const base = LAYOUT[set];
  const out = { ...base, textWell: base.textPanel };
  if (!media) {
    out.well = null;
    out.text = base.textNoMedia;
    if (set === 'land') {
      out.avatar = [14, 14, 12, 12];
      out.name = [30, 14, 134, 16];
      out.qr = [14, 70, 24, 24];
      out.info = [42, 70, 136, 24];
    } else if (set === 'wide') {
      out.avatar = [9, 9, 9, 9];
      out.name = [21, 9, 97, 9];
    }
  } else if (!text) {
    out.well = base.wellNoText;
    out.text = null;
  }
  if (!user) {
    // no header: the text (landscape) or the picture (portrait, square) moves up, below the badge
    if (set === 'land') {
      out.text = media ? [104, 26, 74, 40] : [14, 26, 164, 40];
    } else if (set === 'port' && media) {
      out.well = text ? [14, 26, 80, 80] : [14, 26, 80, 122];
      out.text = text ? [14, 112, 80, 36] : null;
    } else if (set === 'sq' && media) {
      out.well = text ? [12, 24, 40, 44] : [12, 24, 84, 44];
      out.text = text ? [58, 24, 38, 44] : null;
    }
  }
  return out;
}
