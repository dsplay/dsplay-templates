// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'YearProgress';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'year-progress';

export const STYLES = [
  { id: 'ring', name: 'Ring', description: 'A purple screen with a ring that fills along the year.' },
  { id: 'dots', name: 'One dot a day', description: 'A light screen with one dot for each day of the year.' },
  { id: 'band', name: 'Band', description: 'Orange to pink, with a large percentage and a wide bar.' },
  { id: 'graphite', name: 'Graphite', description: 'Dark, with green blocks like a meter.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
