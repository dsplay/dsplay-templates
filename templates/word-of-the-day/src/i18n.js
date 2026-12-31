import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The word and its texts come from the answer of the gateway, in its own languages; these are only the words around them.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Word of the day', 'Palavra do dia', 'Palabra del día', 'Mot du jour', 'Wort des Tages', 'Parola del giorno'],
  ['Portuguese', 'Português', 'Portugués', 'Portugais', 'Portugiesisch', 'Portoghese'],
  ['English', 'Inglês', 'Inglés', 'Anglais', 'Englisch', 'Inglese'],
  ['Spanish', 'Espanhol', 'Español', 'Espagnol', 'Spanisch', 'Spagnolo'],
  ['French', 'Francês', 'Francés', 'Français', 'Französisch', 'Francese'],
  ['German', 'Alemão', 'Alemán', 'Allemand', 'Deutsch', 'Tedesco'],
  ['Italian', 'Italiano', 'Italiano', 'Italien', 'Italienisch', 'Italiano'],
  ['Japanese', 'Japonês', 'Japonés', 'Japonais', 'Japanisch', 'Giapponese'],
  ['Chinese', 'Chinês', 'Chino', 'Chinois', 'Chinesisch', 'Cinese'],
  ['Arabic', 'Árabe', 'Árabe', 'Arabe', 'Arabisch', 'Arabo'],
  ['No word available', 'Palavra indisponível', 'Palabra no disponible', 'Mot indisponible', 'Kein Wort verfügbar', 'Parola non disponibile'],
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
