// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'EuropeInflation';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'europe-inflation';

export const STYLES = [
  { id: 'euro', name: 'Euro', description: 'Blue and gold.' },
  { id: 'jornal', name: 'Newspaper', description: 'Ivory with a serif.' },
  { id: 'grafite', name: 'Graphite', description: 'Dark with green.' },
  { id: 'claro', name: 'Light', description: 'Light background.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
