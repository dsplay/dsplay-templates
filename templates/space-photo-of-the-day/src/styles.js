// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'SpacePhotoOfTheDay';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'space-photo-of-the-day';

export const STYLES = [
  { id: 'cosmos', name: 'Cosmos', description: 'The photo over the whole screen.' },
  { id: 'observatorio', name: 'Observatory', description: 'Deep blue with the photo at the side.' },
  { id: 'orbita', name: 'Orbit', description: 'Black, round photos with a glow.' },
  { id: 'claro', name: 'Light', description: 'White page with a serif title.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
