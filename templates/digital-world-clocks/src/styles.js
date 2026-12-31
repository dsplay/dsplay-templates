// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'DigitalWorldClocks';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'digital-world-clocks';

export const STYLES = [
  { id: 'airport', name: 'Airport', description: 'A dark departures board with yellow digits.' },
  { id: 'light', name: 'Light', description: 'White cards on a soft background.' },
  { id: 'neon', name: 'Neon', description: 'Deep petrol blue with bright digits.' },
  { id: 'daynight', name: 'Day and night', description: 'Each city is light or dark by its own hour.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
