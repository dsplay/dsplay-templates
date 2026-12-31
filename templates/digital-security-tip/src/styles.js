// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'DigitalSecurityTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'digital-security-tip';

export const STYLES = [
  { id: 'shield', name: 'Shield', description: 'Dark navy with cyan accents and moving lights.' },
  { id: 'light', name: 'Light', description: 'A clean light panel with blue accents.' },
  { id: 'violet', name: 'Violet', description: 'Bold violet with white text.' },
  { id: 'caution', name: 'Caution', description: 'Warm yellow that calls for attention, with rounded letters.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
