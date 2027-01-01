// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'DayNightMap';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'day-night-map';

export const STYLES = [
  { id: 'atlas', name: 'Atlas', description: 'A colourful map with blue sea and green land.' },
  { id: 'night', name: 'Night', description: 'Deep blue with golden hours.' },
  { id: 'light', name: 'Light', description: 'A white background with blue grey tones.' },
  { id: 'control', name: 'Control room', description: 'Black and amber, like a control room.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
