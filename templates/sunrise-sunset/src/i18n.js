import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The answer of the gateway carries only numbers, dates and phase ids: every word on screen is here.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Sun today', 'Sol de hoje', 'El sol hoy', 'Le soleil aujourd’hui', 'Sonne heute', 'Il sole oggi'],
  ['Sunrise', 'Nascer do sol', 'Amanecer', 'Lever du soleil', 'Sonnenaufgang', 'Alba'],
  ['Sunset', 'Pôr do sol', 'Atardecer', 'Coucher du soleil', 'Sonnenuntergang', 'Tramonto'],
  ['Sunrise tomorrow', 'Nasce amanhã', 'Amanece mañana', 'Lever demain', 'Aufgang morgen', 'Alba domani'],
  ['{{hours}} h {{minutes}} min of daylight', '{{hours}} h {{minutes}} min de luz', '{{hours}} h {{minutes}} min de luz', '{{hours}} h {{minutes}} min de jour', '{{hours}} Std. {{minutes}} Min. Tageslicht', '{{hours}} h {{minutes}} min di luce'],
  ['The sun has set', 'O sol já se pôs', 'El sol ya se ha puesto', 'Le soleil est couché', 'Die Sonne ist untergegangen', 'Il sole è tramontato'],
  ['The sun does not set today', 'Hoje o sol não se põe', 'Hoy el sol no se pone', 'Le soleil ne se couche pas', 'Die Sonne geht heute nicht unter', 'Oggi il sole non tramonta'],
  ['The sun does not rise today', 'Hoje o sol não nasce', 'Hoy el sol no sale', 'Le soleil ne se lève pas', 'Die Sonne geht heute nicht auf', 'Oggi il sole non sorge'],
  ['Sun times unavailable', 'Horários do sol indisponíveis', 'Horarios del sol no disponibles', 'Horaires du soleil indisponibles', 'Sonnenzeiten nicht verfügbar', 'Orari del sole non disponibili'],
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
