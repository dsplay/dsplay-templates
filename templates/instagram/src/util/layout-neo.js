// Boxes of the relief formats, in rem of the design screen (spec redes-sociais-neo-base, section 5). [x, y, w, h].
// The card margin (6 rem; 3 on the wide) holds the shadow reach (2 rem) plus 4 rem of air.
// Header, footer and chips lay out their own insides with flex; the bars are laid out in sass.

export const LAYOUT = {
  land: {
    card: [6, 6, 180, 96],
    seal: [169, 14, 9, 9],
    well: [14, 14, 80, 80],
    header: [104, 14, 62, 16],
    text: [104, 32, 74, 34],
    footer: [104, 70, 74, 24],
    // post without media: header across, text in a wide well, footer from the left edge
    plainHeader: [14, 14, 150, 16],
    plainWell: [14, 33, 164, 34],
    plainFooter: [14, 70, 164, 24],
    qr: 24,
    qrCode: 16,
    logo: [14, 7],
    sizes: { name: 4.8, handle: 3.6, text: [5.0, 4.5], plain: [9, 4.5], date: 3.4, avatar: 12 },
  },
  port: {
    card: [6, 6, 96, 180],
    seal: [85, 14, 9, 9],
    well: [14, 32, 80, 80],
    header: [14, 14, 69, 12],
    text: [14, 118, 80, 30],
    footer: [14, 154, 80, 24],
    plainHeader: [14, 14, 69, 12],
    plainWell: [14, 32, 80, 116],
    plainFooter: [14, 154, 80, 24],
    qr: 24,
    qrCode: 16,
    logo: [14, 7],
    sizes: { name: 4.6, handle: 3.6, text: [5.0, 4.5], plain: [9, 4.5], date: 3.4, avatar: 12 },
  },
  sq: {
    card: [6, 6, 96, 96],
    seal: [88, 12, 8, 8],
    well: [12, 28, 40, 40],
    header: [12, 12, 74, 12],
    text: [58, 28, 38, 40],
    footer: [12, 74, 84, 22],
    plainHeader: [12, 12, 74, 12],
    plainWell: [12, 28, 84, 40],
    plainFooter: [12, 74, 84, 22],
    qr: 22,
    qrCode: 14,
    logo: null,
    sizes: { name: 4.4, handle: 3.4, text: [4.2, 4.0], plain: [9, 4.5], date: 3.4, avatar: 10 },
  },
  wide: {
    card: [3, 3, 186, 42],
    seal: null,
    well: [9, 9, 30, 30],
    header: [46, 9, 104, 10],
    text: [46, 22, 104, 17],
    footer: [159, 9, 24, 30],
    plainHeader: [9, 9, 141, 10],
    plainWell: [9, 21, 141, 18],
    plainFooter: [159, 9, 24, 30],
    qr: 24,
    qrCode: 16,
    logo: null,
    sizes: { name: 4.2, handle: 3.4, text: [4.4, 4.0], plain: [7, 4.0], date: 3.0, avatar: 9 },
  },
};

export const box = ([x, y, w, h]) => ({
  position: 'absolute', left: `${x}rem`, top: `${y}rem`, width: `${w}rem`, height: `${h}rem`,
});

export const LINE_HEIGHT = 1.2;
