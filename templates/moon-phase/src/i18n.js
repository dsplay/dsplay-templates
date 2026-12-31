import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The answer of the gateway carries only numbers, dates and phase ids: every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Moon phase', 'Fase da lua', 'Fase lunar', 'Phase de la lune', 'Mondphase', 'Fase lunare'],
  ['New moon', 'Lua nova', 'Luna nueva', 'Nouvelle lune', 'Neumond', 'Luna nuova'],
  ['Waxing crescent', 'Lua crescente', 'Luna creciente', 'Premier croissant', 'Zunehmende Sichel', 'Luna crescente'],
  ['First quarter', 'Quarto crescente', 'Cuarto creciente', 'Premier quartier', 'Erstes Viertel', 'Primo quarto'],
  ['Waxing gibbous', 'Gibosa crescente', 'Gibosa creciente', 'Gibbeuse croissante', 'Zunehmender Mond', 'Gibbosa crescente'],
  ['Full moon', 'Lua cheia', 'Luna llena', 'Pleine lune', 'Vollmond', 'Luna piena'],
  ['Waning gibbous', 'Gibosa minguante', 'Gibosa menguante', 'Gibbeuse décroissante', 'Abnehmender Mond', 'Gibbosa calante'],
  ['Last quarter', 'Quarto minguante', 'Cuarto menguante', 'Dernier quartier', 'Letztes Viertel', 'Ultimo quarto'],
  ['Waning crescent', 'Lua minguante', 'Luna menguante', 'Dernier croissant', 'Abnehmende Sichel', 'Luna calante'],
  ['New', 'Nova', 'Nueva', 'Nouvelle', 'Neu', 'Nuova'],
  ['Full', 'Cheia', 'Llena', 'Pleine', 'Voll', 'Piena'],
  ['First', 'Crescente', 'Creciente', 'Premier', 'Zunehmend', 'Primo'],
  ['Last', 'Minguante', 'Menguante', 'Dernier', 'Abnehmend', 'Ultimo'],
  ['{{percent}}% lit', '{{percent}}% iluminada', '{{percent}}% iluminada', 'Éclairée à {{percent}} %', '{{percent}} % beleuchtet', 'Illuminata al {{percent}}%'],
  ['Moon unavailable', 'Lua indisponível', 'Luna no disponible', 'Lune indisponible', 'Mond nicht verfügbar', 'Luna non disponibile'],
  ['January', 'Janeiro', 'Enero', 'Janvier', 'Januar', 'Gennaio'],
  ['February', 'Fevereiro', 'Febrero', 'Février', 'Februar', 'Febbraio'],
  ['March', 'Março', 'Marzo', 'Mars', 'März', 'Marzo'],
  ['April', 'Abril', 'Abril', 'Avril', 'April', 'Aprile'],
  ['May', 'Maio', 'Mayo', 'Mai', 'Mai', 'Maggio'],
  ['June', 'Junho', 'Junio', 'Juin', 'Juni', 'Giugno'],
  ['July', 'Julho', 'Julio', 'Juillet', 'Juli', 'Luglio'],
  ['August', 'Agosto', 'Agosto', 'Août', 'August', 'Agosto'],
  ['September', 'Setembro', 'Septiembre', 'Septembre', 'September', 'Settembre'],
  ['October', 'Outubro', 'Octubre', 'Octobre', 'Oktober', 'Ottobre'],
  ['November', 'Novembro', 'Noviembre', 'Novembre', 'November', 'Novembre'],
  ['December', 'Dezembro', 'Diciembre', 'Décembre', 'Dezember', 'Dicembre'],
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
