import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Weather alerts', 'Alertas meteorológicos', 'Alertas meteorológicas', 'Alertes météo', 'Wetterwarnungen', 'Allerte meteo'],
  ['Extreme', 'Extremo', 'Extremo', 'Extrême', 'Extrem', 'Estremo'],
  ['Severe', 'Grave', 'Grave', 'Grave', 'Schwer', 'Grave'],
  ['Moderate', 'Moderado', 'Moderado', 'Modéré', 'Mäßig', 'Moderato'],
  ['Minor', 'Leve', 'Leve', 'Mineur', 'Gering', 'Lieve'],
  ['Unknown severity', 'Gravidade não informada', 'Gravedad no informada', 'Gravité inconnue', 'Schweregrad unbekannt', 'Gravità non indicata'],
  ['Source: National Weather Service', 'Fonte: National Weather Service', 'Fuente: National Weather Service', 'Source : National Weather Service', 'Quelle: National Weather Service', 'Fonte: National Weather Service'],
  ['This location', 'Este local', 'Este lugar', 'Ce lieu', 'Dieser Ort', 'Questo luogo'],
  ['No active alerts', 'Nenhum alerta em vigor', 'Sin alertas activas', 'Aucune alerte en cours', 'Keine aktiven Warnungen', 'Nessuna allerta attiva'],
  ['Checked at {{time}}', 'Consultado às {{time}}', 'Consultado a las {{time}}', 'Consulté à {{time}}', 'Geprüft um {{time}}', 'Controllato alle {{time}}'],
  ['This screen keeps checking for new alerts.', 'Esta tela continua consultando novos alertas.', 'Esta pantalla sigue consultando nuevas alertas.', 'Cet écran continue de vérifier les nouvelles alertes.', 'Dieser Bildschirm prüft weiter auf neue Warnungen.', 'Questo schermo continua a cercare nuove allerte.'],
  ['until {{time}}', 'até {{time}}', 'hasta {{time}}', 'jusqu\'à {{time}}', 'bis {{time}}', 'fino a {{time}}'],
  ['Follow the guidance of local authorities.', 'Siga as orientações das autoridades locais.', 'Sigue las indicaciones de las autoridades locales.', 'Suivez les consignes des autorités locales.', 'Folgen Sie den Anweisungen der örtlichen Behörden.', 'Segui le indicazioni delle autorità locali.'],
  ['No data available', 'Dados indisponíveis', 'Datos no disponibles', 'Données indisponibles', 'Keine Daten verfügbar', 'Dati non disponibili'],
  ['Jan', 'jan', 'ene', 'janv.', 'Jan.', 'gen'],
  ['Feb', 'fev', 'feb', 'févr.', 'Feb.', 'feb'],
  ['Mar', 'mar', 'mar', 'mars', 'März', 'mar'],
  ['Apr', 'abr', 'abr', 'avr.', 'Apr.', 'apr'],
  ['May', 'mai', 'may', 'mai', 'Mai', 'mag'],
  ['Jun', 'jun', 'jun', 'juin', 'Juni', 'giu'],
  ['Jul', 'jul', 'jul', 'juil.', 'Juli', 'lug'],
  ['Aug', 'ago', 'ago', 'août', 'Aug.', 'ago'],
  ['Sep', 'set', 'sept', 'sept.', 'Sept.', 'set'],
  ['Oct', 'out', 'oct', 'oct.', 'Okt.', 'ott'],
  ['Nov', 'nov', 'nov', 'nov.', 'Nov.', 'nov'],
  ['Dec', 'dez', 'dic', 'déc.', 'Dez.', 'dic'],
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
