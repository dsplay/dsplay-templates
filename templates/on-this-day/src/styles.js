// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'OnThisDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'on-this-day';

export const STYLES = [
  { id: 'almanaque', name: 'Almanac', description: 'Aged paper with a serif.' },
  { id: 'arquivo', name: 'Archive', description: 'Slate grey with an amber year.' },
  { id: 'jornal', name: 'Newspaper', description: 'White page with a red serif.' },
  { id: 'marcos', name: 'Milestones', description: 'Blue with a mint year.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
