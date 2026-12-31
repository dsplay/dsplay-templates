import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The quote and its author come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Quote of the day', 'Frase do dia', 'Frase del día', 'Citation du jour', 'Zitat des Tages', 'Frase del giorno'],
  ['Motivation', 'Motivação', 'Motivación', 'Motivation', 'Motivation', 'Motivazione'],
  ['Teamwork', 'Trabalho em equipe', 'Trabajo en equipo', 'Travail d’équipe', 'Teamarbeit', 'Lavoro di squadra'],
  ['Leadership', 'Liderança', 'Liderazgo', 'Leadership', 'Führung', 'Leadership'],
  ['Customer service', 'Atendimento ao cliente', 'Atención al cliente', 'Service client', 'Kundenservice', 'Servizio al cliente'],
  ['Innovation', 'Inovação', 'Innovación', 'Innovation', 'Innovation', 'Innovazione'],
  ['Well-being', 'Bem-estar', 'Bienestar', 'Bien-être', 'Wohlbefinden', 'Benessere'],
  ['Learning', 'Aprendizado', 'Aprendizaje', 'Apprentissage', 'Lernen', 'Apprendimento'],
  ['Persistence', 'Persistência', 'Perseverancia', 'Persévérance', 'Ausdauer', 'Perseveranza'],
  ['No quote available', 'Frase indisponível', 'Frase no disponible', 'Citation indisponible', 'Kein Zitat verfügbar', 'Frase non disponibile'],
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
