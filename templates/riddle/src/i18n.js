import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Riddle', 'Charada', 'Acertijo', 'Énigme', 'Rätsel', 'Indovinello'],
  ['Logic challenge', 'Desafio de lógica', 'Reto de lógica', 'Défi de logique', 'Denksport', 'Sfida di logica'],
  ['Think about it… the answer is coming', 'Pense um pouco… a resposta já vem', 'Piénsalo un poco… ya viene la respuesta', 'Réfléchissez… la réponse arrive', 'Überleg kurz… gleich kommt die Lösung', 'Pensaci un attimo… la risposta arriva'],
  ['Answer', 'Resposta', 'Respuesta', 'Réponse', 'Lösung', 'Risposta'],
  ['No riddle available', 'Charada indisponível', 'Acertijo no disponible', 'Énigme indisponible', 'Kein Rätsel verfügbar', 'Indovinello non disponibile'],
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
