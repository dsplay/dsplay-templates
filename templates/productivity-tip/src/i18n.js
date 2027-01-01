import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The tip and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Productivity', 'Produtividade', 'Productividad', 'Productivité', 'Produktivität', 'Produttività'],
  ['Working well', 'Trabalhar bem', 'Trabajar bien', 'Bien travailler', 'Gut arbeiten', 'Lavorare bene'],
  ['Focus', 'Foco', 'Concentración', 'Concentration', 'Fokus', 'Concentrazione'],
  ['Time management', 'Organização do tempo', 'Gestión del tiempo', 'Gestion du temps', 'Zeitmanagement', 'Gestione del tempo'],
  ['Meetings', 'Reuniões', 'Reuniones', 'Réunions', 'Besprechungen', 'Riunioni'],
  ['E-mail and messages', 'E-mails e mensagens', 'Correo y mensajes', 'E-mails et messages', 'E-Mails und Nachrichten', 'E-mail e messaggi'],
  ['Teamwork', 'Trabalho em equipe', 'Trabajo en equipo', 'Travail en équipe', 'Teamarbeit', 'Lavoro di squadra'],
  ['Remote work', 'Trabalho remoto', 'Trabajo remoto', 'Télétravail', 'Homeoffice', 'Lavoro da remoto'],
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
