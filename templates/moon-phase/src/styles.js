// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'MoonPhase';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'moon-phase';

export const STYLES = [
  { id: 'starry', name: 'Starry night', description: 'Deep blue with a warm moon.' },
  { id: 'observatory', name: 'Observatory', description: 'Black and teal, like an instrument.' },
  { id: 'light', name: 'Light', description: 'A clean light screen; easy to read in a bright room.' },
  { id: 'almanac', name: 'Almanac', description: 'Cream paper and rust, like an old almanac.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
