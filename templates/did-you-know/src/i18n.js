import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The fact and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Did you know?', 'Você sabia?', '¿Sabías que…?', 'Le saviez-vous ?', 'Schon gewusst?', 'Lo sapevi?'],
  ['General knowledge', 'Conhecimentos gerais', 'Cultura general', 'Culture générale', 'Allgemeinwissen', 'Cultura generale'],
  ['Science', 'Ciências', 'Ciencias', 'Sciences', 'Wissenschaft', 'Scienze'],
  ['History', 'História', 'Historia', 'Histoire', 'Geschichte', 'Storia'],
  ['Geography', 'Geografia', 'Geografía', 'Géographie', 'Geografie', 'Geografia'],
  ['Nature', 'Natureza', 'Naturaleza', 'Nature', 'Natur', 'Natura'],
  ['Sports', 'Esportes', 'Deportes', 'Sports', 'Sport', 'Sport'],
  ['Arts', 'Artes', 'Artes', 'Arts', 'Kunst', 'Arti'],
  ['Technology', 'Tecnologia', 'Tecnología', 'Technologie', 'Technik', 'Tecnologia'],
  ['No fact available', 'Curiosidade indisponível', 'Dato no disponible', 'Anecdote indisponible', 'Kein Fakt verfügbar', 'Curiosità non disponibile'],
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
