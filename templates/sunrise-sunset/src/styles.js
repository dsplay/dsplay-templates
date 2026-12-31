// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'SunriseSunset';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'sunrise-sunset';

export const STYLES = [
  { id: 'dawn', name: 'Dawn', description: 'Peach and yellow, like the first light.' },
  { id: 'day', name: 'Clear day', description: 'A bright blue sky with a yellow sun.' },
  { id: 'golden', name: 'Golden', description: 'Radiant yellow and orange.' },
  { id: 'sand', name: 'Sand', description: 'Blue sky over warm sand.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
