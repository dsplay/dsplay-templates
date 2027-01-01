// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'WeatherAlerts';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'weather-alerts';

export const STYLES = [
  { id: 'radar', name: 'Radar', description: 'Deep blue.' },
  { id: 'sinal', name: 'Signal', description: 'Warning yellow.' },
  { id: 'tempestade', name: 'Storm', description: 'Violet night.' },
  { id: 'claro', name: 'Light', description: 'Light background.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
