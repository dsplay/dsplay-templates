// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'TariffFlag';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'tariff-flag';

export const STYLES = [
  { id: 'night', name: 'Night', description: 'Dark, with the month\'s flag waving in its colour.' },
  { id: 'light', name: 'Light', description: 'A clean light screen; easy to read in a bright room.' },
  { id: 'color', name: 'Full color', description: 'The whole screen in the colour of the flag, to be seen from far away.' },
  { id: 'bill', name: 'Electricity bill', description: 'A paper sheet on a blue wall, like a notice on the electricity bill.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
