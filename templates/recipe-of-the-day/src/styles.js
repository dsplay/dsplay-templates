// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'RecipeOfTheDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'recipe-of-the-day';

export const STYLES = [
  { id: 'toalha', name: 'Tablecloth', description: 'Cream and red, with a serif title.' },
  { id: 'horta', name: 'Garden', description: 'Fresh light green.' },
  { id: 'bistro', name: 'Bistro', description: 'Warm brown and gold.' },
  { id: 'tomate', name: 'Tomato', description: 'Red and orange with a rounded face.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
