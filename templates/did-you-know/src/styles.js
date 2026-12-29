// The styles this package builds. One style is bundled per build (TEMPLATE_STYLE, see vite.config.js and scripts/run.mjs); each becomes its own
// system template in the DSPLAY CMS, with the name, description and type below. The folder of a style is src/styles/<id>/.

/** The media type these templates belong to in the DSPLAY CMS. */
export const CMS_TYPE = 'DidYouKnow';

/** What the zips are called: zips/<ZIP_PREFIX>-<id>.zip */
export const ZIP_PREFIX = 'did-you-know';

export const STYLES = [
  { id: 'lamp', name: 'Lamp', description: 'Deep purple with a golden light bulb that swings and glows over moving lights.' },
  { id: 'magazine', name: 'Magazine', description: 'A warm paper page with serif headlines and a red accent; easy to read in a bright room.' },
  { id: 'neon', name: 'Neon', description: 'A dark screen with glowing cyan lettering.' },
  { id: 'note', name: 'Sticky note', description: 'A yellow note floating over a teal wall.' },
];

export const DEFAULT_STYLE = STYLES[0].id;

export const findStyle = (id) => STYLES.find((style) => style.id === id);
