import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['North Scotland', 'North Scotland', 'North Scotland', 'North Scotland', 'North Scotland', 'North Scotland'],
  ['South Scotland', 'South Scotland', 'South Scotland', 'South Scotland', 'South Scotland', 'South Scotland'],
  ['North West England', 'North West England', 'North West England', 'North West England', 'North West England', 'North West England'],
  ['North East England', 'North East England', 'North East England', 'North East England', 'North East England', 'North East England'],
  ['Yorkshire', 'Yorkshire', 'Yorkshire', 'Yorkshire', 'Yorkshire', 'Yorkshire'],
  ['North Wales and Merseyside', 'North Wales and Merseyside', 'North Wales and Merseyside', 'North Wales and Merseyside', 'North Wales and Merseyside', 'North Wales and Merseyside'],
  ['South Wales', 'South Wales', 'South Wales', 'South Wales', 'South Wales', 'South Wales'],
  ['West Midlands', 'West Midlands', 'West Midlands', 'West Midlands', 'West Midlands', 'West Midlands'],
  ['East Midlands', 'East Midlands', 'East Midlands', 'East Midlands', 'East Midlands', 'East Midlands'],
  ['East England', 'East England', 'East England', 'East England', 'East England', 'East England'],
  ['South West England', 'South West England', 'South West England', 'South West England', 'South West England', 'South West England'],
  ['South England', 'South England', 'South England', 'South England', 'South England', 'South England'],
  ['London', 'London', 'London', 'London', 'London', 'London'],
  ['South East England', 'South East England', 'South East England', 'South East England', 'South East England', 'South East England'],
  ['England', 'England', 'England', 'England', 'England', 'England'],
  ['Scotland', 'Scotland', 'Scotland', 'Scotland', 'Scotland', 'Scotland'],
  ['Wales', 'Wales', 'Wales', 'Wales', 'Wales', 'Wales'],
  ['Great Britain', 'Grã-Bretanha', 'Gran Bretaña', 'Grande-Bretagne', 'Großbritannien', 'Gran Bretagna'],
  ['Very low carbon intensity right now', 'Intensidade de carbono muito baixa agora', 'Intensidad de carbono muy baja ahora', 'Intensité carbone très faible en ce moment', 'Sehr geringe CO₂-Intensität im Moment', 'Intensità di carbonio molto bassa ora'],
  ['Low carbon intensity right now', 'Intensidade de carbono baixa agora', 'Intensidad de carbono baja ahora', 'Intensité carbone faible en ce moment', 'Geringe CO₂-Intensität im Moment', 'Intensità di carbonio bassa ora'],
  ['Moderate carbon intensity right now', 'Intensidade de carbono moderada agora', 'Intensidad de carbono moderada ahora', 'Intensité carbone modérée en ce moment', 'Mittlere CO₂-Intensität im Moment', 'Intensità di carbonio moderata ora'],
  ['High carbon intensity right now', 'Intensidade de carbono alta agora', 'Intensidad de carbono alta ahora', 'Intensité carbone élevée en ce moment', 'Hohe CO₂-Intensität im Moment', 'Intensità di carbonio alta ora'],
  ['Very high carbon intensity right now', 'Intensidade de carbono muito alta agora', 'Intensidad de carbono muy alta ahora', 'Intensité carbone très élevée en ce moment', 'Sehr hohe CO₂-Intensität im Moment', 'Intensità di carbonio molto alta ora'],
  ['Gas', 'Gás', 'Gas', 'Gaz', 'Gas', 'Gas'],
  ['Imports', 'Importação', 'Importación', 'Importations', 'Importe', 'Importazioni'],
  ['Wind', 'Eólica', 'Eólica', 'Éolien', 'Wind', 'Eolico'],
  ['Biomass', 'Biomassa', 'Biomasa', 'Biomasse', 'Biomasse', 'Biomassa'],
  ['Nuclear', 'Nuclear', 'Nuclear', 'Nucléaire', 'Kernkraft', 'Nucleare'],
  ['Solar', 'Solar', 'Solar', 'Solaire', 'Solar', 'Solare'],
  ['Hydro', 'Hídrica', 'Hidráulica', 'Hydraulique', 'Wasserkraft', 'Idroelettrico'],
  ['Coal', 'Carvão', 'Carbón', 'Charbon', 'Kohle', 'Carbone'],
  ['Other', 'Outras', 'Otras', 'Autres', 'Sonstige', 'Altro'],
  ['If you can, run heavy appliances later.', 'Se puder, deixe os aparelhos pesados para depois.', 'Si puedes, usa los aparatos de alto consumo más tarde.', 'Si possible, lancez les gros appareils plus tard.', 'Große Geräte möglichst später laufen lassen.', 'Se puoi, usa più tardi gli elettrodomestici pesanti.'],
  ['A moment like any other to use electricity.', 'Um momento comum para usar energia.', 'Un momento normal para usar electricidad.', 'Un moment ordinaire pour utiliser l\'électricité.', 'Ein gewöhnlicher Zeitpunkt für den Stromverbrauch.', 'Un momento normale per usare l\'elettricità.'],
  ['A good time to use electricity.', 'Bom momento para usar energia.', 'Buen momento para usar electricidad.', 'Bon moment pour utiliser l\'électricité.', 'Ein guter Zeitpunkt für den Stromverbrauch.', 'Un buon momento per usare l\'elettricità.'],
  ['Cleaner energy', 'Energia mais limpa', 'Energía más limpia', 'Énergie plus propre', 'Sauberere Energie', 'Energia più pulita'],
  ['Next cleaner window starts around {{time}}', 'Próxima janela mais limpa por volta das {{time}}', 'La próxima franja más limpia empieza hacia las {{time}}', 'Prochain créneau plus propre vers {{time}}', 'Nächstes saubereres Zeitfenster gegen {{time}}', 'Prossima fascia più pulita verso le {{time}}'],
  ['Where the electricity comes from', 'De onde vem a eletricidade', 'De dónde viene la electricidad', 'D\'où vient l\'électricité', 'Woher der Strom kommt', 'Da dove viene l\'elettricità'],
  ['No data available', 'Dados indisponíveis', 'Datos no disponibles', 'Données indisponibles', 'Keine Daten verfügbar', 'Dati non disponibili'],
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
