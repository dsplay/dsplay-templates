import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The tip and its detail come from the answer of the gateway, in its own language; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Digital security', 'Segurança digital', 'Seguridad digital', 'Sécurité numérique', 'Digitale Sicherheit', 'Sicurezza digitale'],
  ['Security at work', 'Segurança no dia a dia', 'Seguridad en el trabajo', 'La sécurité au travail', 'Sicherheit im Alltag', 'Sicurezza al lavoro'],
  ['Passwords and access', 'Senhas e acessos', 'Contraseñas y accesos', 'Mots de passe et accès', 'Passwörter und Zugänge', 'Password e accessi'],
  ['Scams and phishing', 'Golpes e phishing', 'Estafas y phishing', 'Arnaques et hameçonnage', 'Betrug und Phishing', 'Truffe e phishing'],
  ['Personal data', 'Dados pessoais', 'Datos personales', 'Données personnelles', 'Personenbezogene Daten', 'Dati personali'],
  ['Computers and phones', 'Computadores e celulares', 'Ordenadores y móviles', 'Ordinateurs et téléphones', 'Computer und Handys', 'Computer e telefoni'],
  ['Social networks', 'Redes sociais', 'Redes sociales', 'Réseaux sociaux', 'Soziale Netzwerke', 'Reti sociali'],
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
