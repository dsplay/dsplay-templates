// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'ArtworkOfTheDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'artwork-of-the-day';

export const STYLES = [
  { id: 'galeria', name: 'Gallery', description: 'Dark green wall with a gold frame.' },
  { id: 'museu', name: 'Museum', description: 'Light wall with a label card.' },
  { id: 'noite', name: 'Night', description: 'Black, the painting alone above its caption.' },
  { id: 'papel', name: 'Paper', description: 'Warm paper, text on the left.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
