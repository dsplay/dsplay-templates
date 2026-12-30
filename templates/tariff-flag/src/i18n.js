import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The answer of the gateway carries only the month, the flag and its cost: every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Electricity tariff flag', 'Bandeira tarifária', 'Bandera tarifaria', 'Drapeau tarifaire', 'Tarifflagge', 'Bandiera tariffaria'],
  ['Green flag', 'Bandeira verde', 'Bandera verde', 'Drapeau vert', 'Grüne Flagge', 'Bandiera verde'],
  ['Yellow flag', 'Bandeira amarela', 'Bandera amarilla', 'Drapeau jaune', 'Gelbe Flagge', 'Bandiera gialla'],
  ['Red flag, level 1', 'Bandeira vermelha 1', 'Bandera roja, nivel 1', 'Drapeau rouge, niveau 1', 'Rote Flagge, Stufe 1', 'Bandiera rossa, livello 1'],
  ['Red flag, level 2', 'Bandeira vermelha 2', 'Bandera roja, nivel 2', 'Drapeau rouge, niveau 2', 'Rote Flagge, Stufe 2', 'Bandiera rossa, livello 2'],
  ['Water shortage flag', 'Escassez hídrica', 'Escasez hídrica', 'Pénurie d\'eau', 'Wasserknappheit', 'Scarsità idrica'],
  ['No extra charge on the bill', 'Sem cobrança extra na conta', 'Sin cargo extra en la factura', 'Aucun supplément sur la facture', 'Kein Aufschlag auf der Rechnung', 'Nessun costo extra in bolletta'],
  ['+ {{cost}} per 100 kWh, before taxes', '+ {{cost}} a cada 100 kWh, antes de impostos', '+ {{cost}} por cada 100 kWh, antes de impuestos', '+ {{cost}} par 100 kWh, hors taxes', '+ {{cost}} je 100 kWh, vor Steuern', '+ {{cost}} ogni 100 kWh, tasse escluse'],
  ['Source: ANEEL', 'Fonte: ANEEL', 'Fuente: ANEEL', 'Source : ANEEL', 'Quelle: ANEEL', 'Fonte: ANEEL'],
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
  ['Tariff flag unavailable', 'Bandeira indisponível', 'Bandera no disponible', 'Drapeau indisponible', 'Tarifflagge nicht verfügbar', 'Bandiera non disponibile'],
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
