// Boxes of the formats with blocks, in rem of the design screen (spec redes-sociais-impact-base, section 5). [x, y, w, h].
// Respect >= 4 rem between blocks and from the edge, counting the hard shadow. Insides are laid out with flex; the bars in sass.

export const LAYOUT = {
  land: {
    media: [8, 9, 90, 90],
    mediaBorder: 1.0,
    mediaShadow: 1.2,
    header: [108, 9, 74, 18],
    text: [108, 33, 74, 37],
    footer: [108, 76, 74, 24],
    // post without media: header and text across the whole width, footer below
    plainHeader: [8, 9, 174, 18],
    plainText: [8, 33, 174, 37],
    plainFooter: [8, 76, 174, 24],
    qr: 20,
    qrCode: 16,
    logo: [14, 7],
    tile: 10,
    sizes: { avatar: 14, name: 5.0, handle: 3.4, text: [5.0, 4.5], plain: [9, 4.5], date: 3.4 },
  },
  port: {
    header: [8, 8, 90, 18],
    media: [8, 32, 90, 90],
    mediaBorder: 1.0,
    mediaShadow: 1.2,
    text: [8, 128, 90, 28],
    footer: [8, 162, 90, 24],
    plainHeader: [8, 8, 90, 18],
    plainText: [8, 32, 90, 120],
    plainFooter: [8, 162, 90, 24],
    qr: 20,
    qrCode: 16,
    logo: [14, 7],
    tile: 10,
    sizes: { avatar: 14, name: 5.0, handle: 3.4, text: [5.0, 4.5], plain: [9, 4.5], date: 3.4 },
  },
  sq: {
    header: [8, 8, 90, 12],
    media: [8, 26, 46, 46],
    mediaBorder: 0.6,
    mediaShadow: 0.8,
    text: [62, 26, 36, 46],
    footer: [8, 78, 90, 24],
    plainHeader: [8, 8, 90, 12],
    plainText: [8, 26, 90, 46],
    plainFooter: [8, 78, 90, 24],
    qr: 20,
    qrCode: 14,
    logo: null,
    tile: 8,
    sizes: { avatar: 10, name: 4.4, handle: 3.2, text: [4.2, 4.0], plain: [9, 4.5], date: 3.2 },
  },
  wide: {
    media: [7, 7, 34, 34],
    mediaBorder: 0.6,
    mediaShadow: 0.8,
    text: [48, 7, 102, 34],
    footer: [157, 7, 28, 34],
    plainText: [7, 7, 143, 34],
    plainFooter: [157, 7, 28, 34],
    header: null,
    qr: 20,
    qrCode: 16,
    logo: null,
    tile: 8,
    sizes: { avatar: 8, name: 4.0, handle: 3.0, text: [4.4, 4.0], plain: [7, 4.0], date: 3.0 },
  },
};

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

export const LINE_HEIGHT = 1.2;

// hard shadows (blur 0), always ink
export const SHADOW = {
  small: '0.4rem 0.4rem 0 #141414',
  medium: '0.8rem 0.8rem 0 #141414',
  large: '1.2rem 1.2rem 0 #141414',
};
