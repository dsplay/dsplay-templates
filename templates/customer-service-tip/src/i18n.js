import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The tip and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Customer service', 'Atendimento ao cliente', 'Atención al cliente', 'Service client', 'Kundenservice', 'Assistenza clienti'],
  ['Serving well', 'Bom atendimento', 'Buena atención', 'Bien accueillir', 'Guter Service', 'Buon servizio'],
  ['Welcoming', 'Acolhimento', 'Acogida', 'Accueil', 'Begrüßung', 'Accoglienza'],
  ['Listening', 'Escuta', 'Escucha', 'Écoute', 'Zuhören', 'Ascolto'],
  ['Complaints', 'Reclamações', 'Reclamaciones', 'Réclamations', 'Beschwerden', 'Reclami'],
  ['Communication', 'Comunicação', 'Comunicación', 'Communication', 'Kommunikation', 'Comunicazione'],
  ['Phone and messages', 'Telefone e mensagens', 'Teléfono y mensajes', 'Téléphone et messages', 'Telefon und Nachrichten', 'Telefono e messaggi'],
  ['After-sales', 'Pós-venda', 'Posventa', 'Après-vente', 'Nachbetreuung', 'Post-vendita'],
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
