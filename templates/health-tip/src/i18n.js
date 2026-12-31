import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The tip and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Health and well-being', 'Saúde e bem-estar', 'Salud y bienestar', 'Santé et bien-être', 'Gesundheit und Wohlbefinden', 'Salute e benessere'],
  ['Everyday health', 'Saúde no dia a dia', 'Salud cotidiana', 'La santé au quotidien', 'Gesundheit im Alltag', 'Salute quotidiana'],
  ['Breaks and posture', 'Pausas e ergonomia', 'Pausas y postura', 'Pauses et posture', 'Pausen und Haltung', 'Pause e postura'],
  ['Hydration', 'Hidratação', 'Hidratación', 'Hydratation', 'Trinken', 'Idratazione'],
  ['Eating well', 'Alimentação', 'Alimentación', 'Alimentation', 'Ernährung', 'Alimentazione'],
  ['Moving more', 'Movimento', 'Movimiento', 'Bouger plus', 'Bewegung', 'Movimento fisico'],
  ['Sleep', 'Sono', 'Sueño', 'Sommeil', 'Schlaf', 'Sonno'],
  ['Mental well-being', 'Saúde mental', 'Salud mental', 'Santé mentale', 'Mentale Gesundheit', 'Benessere mentale'],
  ['No tip available', 'Dica indisponível', 'Consejo no disponible', 'Conseil indisponible', 'Kein Tipp verfügbar', 'Consiglio non disponibile'],
];

const LANGUAGES = ['pt', 'es', 'fr', 'de', 'it'];

const resources = { en: { translations: {} } };
LANGUAGES.forEach((lng) => { resources[lng] = { translations: {} }; });
ROWS.forEach(([key, ...texts]) => {
  resources.en.translations[key] = key;
  LANGUAGES.forEach((lng, i) => { resources[lng].translations[key] = texts[i]; });
});

// i18next's default export is the same instance whose methods (use/init/...) are
// individually re-exported by name, so this is a known false positive.
// eslint-disable-next-line import/no-named-as-default-member
i18n
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: {
      default: ['en'],
    },
    debug: false,

    // have a common namespace used around the full app
    ns: ['translations'],
    defaultNS: 'translations',

    keySeparator: false, // we use content as keys
    nsSeparator: false, // and some of them end with a colon

    interpolation: {
      escapeValue: false, // not needed for react!!
      formatSeparator: ',',
    },

    react: {
      wait: true,
    },
  });

export default i18n;
