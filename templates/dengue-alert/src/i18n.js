import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Dengue alert', 'Alerta de dengue', 'Alerta de dengue', 'Alerte dengue', 'Dengue-Warnung', 'Allerta dengue'],
  ['Low', 'Baixo', 'Bajo', 'Faible', 'Niedrig', 'Basso'],
  ['Attention', 'Atenção', 'Atención', 'Vigilance', 'Achtung', 'Attenzione'],
  ['Alert', 'Alerta', 'Alerta', 'Alerte', 'Warnung', 'Allerta'],
  ['Emergency', 'Emergência', 'Emergencia', 'Urgence', 'Notfall', 'Emergenza'],
  ['Steady', 'Estável', 'Estable', 'Stable', 'Stabil', 'Stabile'],
  ['Rising for 1 week', 'Em alta há 1 semana', 'En aumento desde hace 1 semana', 'En hausse depuis 1 semaine', 'Seit 1 Woche steigend', 'In aumento da 1 settimana'],
  ['Falling for 1 week', 'Em queda há 1 semana', 'En descenso desde hace 1 semana', 'En baisse depuis 1 semaine', 'Seit 1 Woche sinkend', 'In calo da 1 settimana'],
  ['Rising for {{count}} weeks', 'Em alta há {{count}} semanas', 'En aumento desde hace {{count}} semanas', 'En hausse depuis {{count}} semaines', 'Seit {{count}} Wochen steigend', 'In aumento da {{count}} settimane'],
  ['Falling for {{count}} weeks', 'Em queda há {{count}} semanas', 'En descenso desde hace {{count}} semanas', 'En baisse depuis {{count}} semaines', 'Seit {{count}} Wochen sinkend', 'In calo da {{count}} settimane'],
  ['{{count}} estimated cases in the week', '{{count}} casos estimados na semana', '{{count}} casos estimados en la semana', '{{count}} cas estimés dans la semaine', '{{count}} geschätzte Fälle in der Woche', '{{count}} casi stimati nella settimana'],
  ['{{value}} per 100,000 people', '{{value}} por 100 mil habitantes', '{{value}} por 100.000 habitantes', '{{value}} pour 100 000 habitants', '{{value}} je 100.000 Einwohner', '{{value}} ogni 100.000 abitanti'],
  ['Fever and body ache? See a doctor and do not take anti-inflammatories.', 'Febre com dor no corpo? Procure um posto de saúde e não tome anti-inflamatório.', '¿Fiebre y dolor en el cuerpo? Consulta a un médico y no tomes antiinflamatorios.', 'Fièvre et courbatures ? Consultez un médecin et évitez les anti-inflammatoires.', 'Fieber und Gliederschmerzen? Zum Arzt gehen und keine Entzündungshemmer nehmen.', 'Febbre e dolori? Rivolgiti a un medico e non prendere antinfiammatori.'],
  ['Get rid of standing water in pots, tyres and gutters.', 'Elimine água parada em vasos, pneus e calhas.', 'Elimina el agua estancada en macetas, neumáticos y canalones.', 'Éliminez l\'eau stagnante des pots, pneus et gouttières.', 'Stehendes Wasser in Töpfen, Reifen und Rinnen beseitigen.', 'Elimina l\'acqua stagnante in vasi, pneumatici e grondaie.'],
  ['Estimated cases per week', 'Casos estimados por semana', 'Casos estimados por semana', 'Cas estimés par semaine', 'Geschätzte Fälle pro Woche', 'Casi stimati per settimana'],
  ['Source: InfoDengue (Fiocruz/FGV)', 'Fonte: InfoDengue (Fiocruz/FGV)', 'Fuente: InfoDengue (Fiocruz/FGV)', 'Source : InfoDengue (Fiocruz/FGV)', 'Quelle: InfoDengue (Fiocruz/FGV)', 'Fonte: InfoDengue (Fiocruz/FGV)'],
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
