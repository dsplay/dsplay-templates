// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'CustomerServiceTip';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'customer-service-tip';

export const STYLES = [
  { id: 'solar', name: 'Sunny', description: 'Bold orange with rounded white letters.' },
  { id: 'creme', name: 'Cream', description: 'Soft cream with orange accents.' },
  { id: 'turquesa', name: 'Turquoise', description: 'Light turquoise, fresh and calm.' },
  { id: 'vinho', name: 'Wine', description: 'Deep wine with peach accents.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
