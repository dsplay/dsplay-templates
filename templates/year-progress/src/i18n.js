import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// Every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Progress of {{year}}', 'Progresso de {{year}}', 'Progreso de {{year}}', 'Avancement de {{year}}', 'Fortschritt {{year}}', 'Avanzamento del {{year}}'],
  ['Day {{day}} of {{total}}', 'Dia {{day}} de {{total}}', 'Día {{day}} de {{total}}', 'Jour {{day}} sur {{total}}', 'Tag {{day}} von {{total}}', 'Giorno {{day}} di {{total}}'],
  ['{{left}} days left', 'faltam {{left}} dias', 'faltan {{left}} días', 'encore {{left}} jours', 'noch {{left}} Tage', 'mancano {{left}} giorni'],
  ['Last day of the year', 'Último dia do ano', 'Último día del año', 'Dernier jour de l\'année', 'Letzter Tag des Jahres', 'Ultimo giorno dell\'anno'],
  ['1 day left', 'falta 1 dia', 'falta 1 día', 'encore 1 jour', 'noch 1 Tag', 'manca 1 giorno'],
  ['of {{year}}', 'de {{year}}', 'de {{year}}', 'de {{year}}', 'von {{year}}', 'del {{year}}'],
  ['Quarter {{quarter}}', '{{quarter}}º trimestre', 'Trimestre {{quarter}}', 'Trimestre {{quarter}}', 'Quartal {{quarter}}', 'Trimestre {{quarter}}'],
  ['Week {{week}}', 'Semana {{week}}', 'Semana {{week}}', 'Semaine {{week}}', 'Woche {{week}}', 'Settimana {{week}}'],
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
