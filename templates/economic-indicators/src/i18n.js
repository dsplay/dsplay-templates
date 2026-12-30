import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The answer of the gateway carries only numbers and months: every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Economic indicators', 'Indicadores econômicos', 'Indicadores económicos', 'Indicateurs économiques', 'Wirtschaftsindikatoren', 'Indicatori economici'],
  ['Selic', 'Selic', 'Selic', 'Selic', 'Selic', 'Selic'],
  ['IPCA', 'IPCA', 'IPCA', 'IPCA', 'IPCA', 'IPCA'],
  ['IPCA 12 months', 'IPCA 12 meses', 'IPCA 12 meses', 'IPCA 12 mois', 'IPCA 12 Monate', 'IPCA 12 mesi'],
  ['CDI', 'CDI', 'CDI', 'CDI', 'CDI', 'CDI'],
  ['Selic rate', 'Taxa Selic', 'Tasa Selic', 'Taux Selic', 'Selic-Zinssatz', 'Tasso Selic'],
  ['Inflation (IPCA)', 'Inflação (IPCA)', 'Inflación (IPCA)', 'Inflation (IPCA)', 'Inflation (IPCA)', 'Inflazione (IPCA)'],
  ['IPCA in 12 months', 'IPCA em 12 meses', 'IPCA en 12 meses', 'IPCA sur 12 mois', 'IPCA in 12 Monaten', 'IPCA in 12 mesi'],
  ['per year', 'ao ano', 'al año', 'par an', 'pro Jahr', 'all\'anno'],
  ['per year, target set by Copom', 'ao ano, meta definida pelo Copom', 'al año, meta fijada por el Copom', 'par an, objectif fixé par le Copom', 'pro Jahr, Zielwert des Copom', 'all\'anno, obiettivo fissato dal Copom'],
  ['in {{month}}', 'em {{month}}', 'en {{month}}', 'en {{month}}', 'im {{month}}', 'a {{month}}'],
  ['through {{month}}', 'até {{month}}', 'hasta {{month}}', 'jusqu\'à {{month}}', 'bis {{month}}', 'fino a {{month}}'],
  ['Last 12 months (% per year)', 'Últimos 12 meses (% ao ano)', 'Últimos 12 meses (% al año)', '12 derniers mois (% par an)', 'Letzte 12 Monate (% pro Jahr)', 'Ultimi 12 mesi (% all\'anno)'],
  ['IPCA month by month (%)', 'IPCA mês a mês (%)', 'IPCA mes a mes (%)', 'IPCA mois par mois (%)', 'IPCA Monat für Monat (%)', 'IPCA mese per mese (%)'],
  ['IPCA over 12 months (%)', 'IPCA acumulado em 12 meses (%)', 'IPCA acumulado en 12 meses (%)', 'IPCA cumulé sur 12 mois (%)', 'IPCA über 12 Monate (%)', 'IPCA cumulato su 12 mesi (%)'],
  ['Source: Central Bank of Brazil', 'Fonte: Banco Central do Brasil', 'Fuente: Banco Central de Brasil', 'Source : Banque centrale du Brésil', 'Quelle: Zentralbank von Brasilien', 'Fonte: Banca centrale del Brasile'],
  ['Indicators unavailable', 'Indicadores indisponíveis', 'Indicadores no disponibles', 'Indicateurs indisponibles', 'Indikatoren nicht verfügbar', 'Indicatori non disponibili'],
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
