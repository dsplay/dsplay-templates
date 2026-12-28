// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/; `background` is painted by
// index.html before anything loads.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'Chinese Horoscope';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'chinese-horoscope';

export const STYLES = [
  {
    id: 'starry-sky',
    name: 'Starry Sky',
    background: '#070b18',
    description: 'One animal of the Chinese zodiac per screen on a night sky, with its birth years, element, the love, work and health scores, the lucky number, colour and match.',
  },
  {
    id: 'duo',
    name: 'Duo',
    background: '#0d1030',
    description: 'Two animals side by side (stacked on a portrait screen), so the twelve animals go by in six screens.',
  },
  {
    id: 'daylight',
    name: 'Daylight',
    background: '#fff1e2',
    description: 'A light, warm theme with a gradient tile for the animal, the scores in a card and the twelve animals as tiles.',
  },
  {
    id: 'golden-age',
    name: 'Golden Age',
    background: '#120e08',
    description: 'A gold-on-black art deco frame, the animal drawn in gold inside a ring and the scores as stars.',
  },
  {
    id: 'candy',
    name: 'Candy',
    background: '#ffe7d4',
    description: 'Soft pastel colours by element, a big friendly animal and the scores as pills.',
  },
  {
    id: 'neon-nights',
    name: 'Neon Nights',
    background: '#1a0638',
    description: 'A synthwave night with a glowing animal name, a neon drawing and the scores as light bars.',
  },
  {
    id: 'gazette',
    name: 'Gazette',
    background: '#f3eee3',
    description: 'A newspaper page: serif type on paper, a big animal in ink with a red seal and the scores as rules.',
  },
  {
    id: 'spectrum',
    name: 'Spectrum',
    background: '#1f2a44',
    description: 'A bold full-colour screen by element with a huge animal name and the scores as bars.',
  },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
