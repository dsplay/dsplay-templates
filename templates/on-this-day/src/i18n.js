import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['On this day', 'Neste dia na história', 'Un día como hoy', 'Ce jour-là', 'An diesem Tag', 'Accadde oggi'],
  ['Source: Wikipedia · CC BY-SA 4.0', 'Fonte: Wikipédia · CC BY-SA 4.0', 'Fuente: Wikipedia · CC BY-SA 4.0', 'Source : Wikipédia · CC BY-SA 4.0', 'Quelle: Wikipedia · CC BY-SA 4.0', 'Fonte: Wikipedia · CC BY-SA 4.0'],
  ['No facts available', 'Fatos indisponíveis', 'Datos no disponibles', 'Faits indisponibles', 'Keine Fakten verfügbar', 'Fatti non disponibili'],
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
