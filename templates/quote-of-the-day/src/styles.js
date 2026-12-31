// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'QuoteOfTheDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'quote-of-the-day';

export const STYLES = [
  { id: 'dawn', name: 'Dawn', description: 'A warm sunrise gradient with drifting lights.' },
  { id: 'paper', name: 'Paper', description: 'A cream paper card with an italic serif.' },
  { id: 'night', name: 'Night', description: 'Navy and gold, with a classic serif.' },
  { id: 'vivid', name: 'Vivid', description: 'Purple and pink with a rounded face.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
