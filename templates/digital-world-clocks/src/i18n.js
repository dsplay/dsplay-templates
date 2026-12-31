import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The media carries only city names as the CMS stores them: every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['World time', 'Horário mundial', 'Hora mundial', 'Heure dans le monde', 'Weltzeit', 'Ora nel mondo'],
  ['Local', 'Local', 'Local', 'Local', 'Ortszeit', 'Locale'],
  ['same time', 'mesma hora', 'misma hora', 'même heure', 'gleiche Zeit', 'stessa ora'],
  ['Sun', 'dom', 'dom', 'dim', 'So', 'dom'],
  ['Mon', 'seg', 'lun', 'lun', 'Mo', 'lun'],
  ['Tue', 'ter', 'mar', 'mar', 'Di', 'mar'],
  ['Wed', 'qua', 'mié', 'mer', 'Mi', 'mer'],
  ['Thu', 'qui', 'jue', 'jeu', 'Do', 'gio'],
  ['Fri', 'sex', 'vie', 'ven', 'Fr', 'ven'],
  ['Sat', 'sáb', 'sáb', 'sam', 'Sa', 'sab'],
  ['Jan', 'jan', 'ene', 'janv', 'Jan', 'gen'],
  ['Feb', 'fev', 'feb', 'févr', 'Feb', 'feb'],
  ['Mar', 'mar', 'mar', 'mars', 'März', 'mar'],
  ['Apr', 'abr', 'abr', 'avr', 'Apr', 'apr'],
  ['May', 'mai', 'may', 'mai', 'Mai', 'mag'],
  ['Jun', 'jun', 'jun', 'juin', 'Juni', 'giu'],
  ['Jul', 'jul', 'jul', 'juil', 'Juli', 'lug'],
  ['Aug', 'ago', 'ago', 'août', 'Aug', 'ago'],
  ['Sep', 'set', 'sept', 'sept', 'Sept', 'set'],
  ['Oct', 'out', 'oct', 'oct', 'Okt', 'ott'],
  ['Nov', 'nov', 'nov', 'nov', 'Nov', 'nov'],
  ['Dec', 'dez', 'dic', 'déc', 'Dez', 'dic'],
  ['Cairo', 'Cairo', 'El Cairo', 'Le Caire', 'Kairo', 'Il Cairo'],
  ['Johannesburg', 'Joanesburgo', 'Johannesburgo', 'Johannesburg', 'Johannesburg', 'Johannesburg'],
  ['Buenos Aires', 'Buenos Aires', 'Buenos Aires', 'Buenos Aires', 'Buenos Aires', 'Buenos Aires'],
  ['Asuncion', 'Assunção', 'Asunción', 'Asunción', 'Asunción', 'Asunción'],
  ['Bogota', 'Bogotá', 'Bogotá', 'Bogota', 'Bogotá', 'Bogotá'],
  ['Chicago', 'Chicago', 'Chicago', 'Chicago', 'Chicago', 'Chicago'],
  ['Lima', 'Lima', 'Lima', 'Lima', 'Lima', 'Lima'],
  ['New York', 'Nova York', 'Nueva York', 'New York', 'New York', 'New York'],
  ['Recife', 'Recife', 'Recife', 'Recife', 'Recife', 'Recife'],
  ['São Paulo', 'São Paulo', 'São Paulo', 'São Paulo', 'São Paulo', 'San Paolo'],
  ['Dubai', 'Dubai', 'Dubái', 'Dubaï', 'Dubai', 'Dubai'],
  ['Hong Kong', 'Hong Kong', 'Hong Kong', 'Hong Kong', 'Hongkong', 'Hong Kong'],
  ['Tokyo', 'Tóquio', 'Tokio', 'Tokyo', 'Tokio', 'Tokyo'],
  ['Cape Verde', 'Cabo Verde', 'Cabo Verde', 'Cap-Vert', 'Kap Verde', 'Capo Verde'],
  ['Amsterdam', 'Amsterdã', 'Ámsterdam', 'Amsterdam', 'Amsterdam', 'Amsterdam'],
  ['Berlin', 'Berlim', 'Berlín', 'Berlin', 'Berlin', 'Berlino'],
  ['Dublin', 'Dublin', 'Dublín', 'Dublin', 'Dublin', 'Dublino'],
  ['Lisbon', 'Lisboa', 'Lisboa', 'Lisbonne', 'Lissabon', 'Lisbona'],
  ['London', 'Londres', 'Londres', 'Londres', 'London', 'Londra'],
  ['Luxembourg', 'Luxemburgo', 'Luxemburgo', 'Luxembourg', 'Luxemburg', 'Lussemburgo'],
  ['Madrid', 'Madri', 'Madrid', 'Madrid', 'Madrid', 'Madrid'],
  ['Moscow', 'Moscou', 'Moscú', 'Moscou', 'Moskau', 'Mosca'],
  ['Paris', 'Paris', 'París', 'Paris', 'Paris', 'Parigi'],
  ['Rome', 'Roma', 'Roma', 'Rome', 'Rom', 'Roma'],
  ['Zurich', 'Zurique', 'Zúrich', 'Zurich', 'Zürich', 'Zurigo'],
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
