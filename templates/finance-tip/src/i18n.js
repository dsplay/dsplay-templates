import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The tip and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Money tips', 'Educação financeira', 'Educación financiera', 'Éducation financière', 'Finanzwissen', 'Educazione finanziaria'],
  ['Personal finance', 'Finanças pessoais', 'Finanzas personales', 'Finances personnelles', 'Private Finanzen', 'Finanze personali'],
  ['Budget', 'Orçamento', 'Presupuesto', 'Budget', 'Haushaltsplan', 'Bilancio'],
  ['Saving', 'Reserva e poupança', 'Ahorro', 'Épargne', 'Sparen', 'Risparmio'],
  ['Credit and debt', 'Crédito e dívidas', 'Crédito y deudas', 'Crédit et dettes', 'Kredit und Schulden', 'Credito e debiti'],
  ['Mindful shopping', 'Consumo consciente', 'Consumo responsable', 'Consommation responsable', 'Bewusst einkaufen', 'Consumo consapevole'],
  ['Planning', 'Planejamento', 'Planificación', 'Planification', 'Planung', 'Pianificazione'],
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
