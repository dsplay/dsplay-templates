const HEX = /^#[0-9a-f]{6}$/i;
const PICTURE = /^data:image\/(png|jpeg);base64,[a-z0-9+/]+={0,2}$/i;

// The words of the template itself; everything else is the media's own text.
const WORDS = {
  en: { scan: 'Point your phone camera', closed: 'This survey is closed' },
  pt: { scan: 'Aponte a câmera do celular', closed: 'Pesquisa encerrada' },
  es: { scan: 'Apunta la cámara del celular', closed: 'Encuesta cerrada' },
  fr: { scan: 'Visez avec votre téléphone', closed: 'Enquête terminée' },
  de: { scan: 'Mit der Handykamera scannen', closed: 'Umfrage beendet' },
  it: { scan: 'Inquadra con il telefono', closed: 'Sondaggio chiuso' },
};

export const wordsOf = (lang) => WORDS[String(lang || '').slice(0, 2).toLowerCase()] || WORDS.en;

const text = (value) => (typeof value === 'string' ? value.trim() : '');
const colour = (value, fallback) => (HEX.test(value) ? value : fallback);
const picture = (value) => (PICTURE.test(value) ? value : '');

// A player that speaks to the gateway hands the answer over as `media.result` (a link of its own screen); the others get the same
// values as fields of the media, with one link for every screen.
export function surveyOf(media = {}) {
  const result = media.result || {};
  const colors = result.colors || {};
  return {
    url: text(result.url || media.surveyUrl),
    title: text(result.title || media.surveyTitle),
    text: text(result.url ? result.text : media.surveyText),
    lang: text(result.lang || media.surveyLang),
    open: result.open !== false,
    background: colour(colors.background || media.surveyBackground, '#1D4ED8'),
    ink: colour(colors.text || media.surveyTextColor, '#FFFFFF'),
    accent: colour(colors.accent || media.surveyAccent, '#FBBF24'),
    logo: picture(result.logo || media.surveyLogo),
    photo: picture(result.photo || media.surveyPhoto),
  };
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// The far end of the background gradient: away from the text, so the text keeps its contrast.
export function shadeOf(background, ink) {
  const [r, g, b] = rgb(ink);
  const to = r * 0.299 + g * 0.587 + b * 0.114 > 127 ? 0 : 255;
  return `rgb(${rgb(background).map((v) => Math.round(v + (to - v) * 0.35)).join(', ')})`;
}

// One design, rearranged by the shape of the region.
export function layoutOf(width, height) {
  const ratio = width / height;
  if (ratio >= 3.5 && height < 300) return 'bar';
  if (ratio <= 0.3) return 'column';
  return ratio >= 1.25 ? 'wide' : 'tall';
}

// The sizes of each layout, in px: the text size it starts from (the component shrinks it until everything fits), the QR and the logo.
export function sizesOf(layout, width, height) {
  const short = Math.min(width, height);
  const sizes = {
    bar: { font: height * (height < 100 ? 0.46 : 0.3), qr: height * 0.9, logo: [width * 0.16, height * 0.75] },
    column: { font: width * 0.17, qr: width * 0.9, logo: [width * 0.92, width * 0.6] },
    wide: { font: Math.min(height * 0.11, width * 0.06), qr: Math.min(height * 0.66, width * 0.36), logo: [width * 0.3, height * 0.2] },
    tall: { font: short * 0.085, qr: width / height > 0.9 ? height * 0.46 : Math.min(width * 0.64, height * 0.38), logo: [width * 0.6, height * 0.12] },
  }[layout];
  return { font: Math.round(sizes.font), qr: Math.round(sizes.qr), logo: sizes.logo.map(Math.round) };
}
