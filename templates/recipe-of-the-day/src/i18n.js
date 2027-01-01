import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Recipe of the day', 'Receita do dia', 'Receta del día', 'Recette du jour', 'Rezept des Tages', 'Ricetta del giorno'],
  ['{{minutes}} min', '{{minutes}} min', '{{minutes}} min', '{{minutes}} min', '{{minutes}} Min.', '{{minutes}} min'],
  ['1 serving', '1 porção', '1 porción', '1 portion', '1 Portion', '1 porzione'],
  ['{{servings}} servings', '{{servings}} porções', '{{servings}} porciones', '{{servings}} portions', '{{servings}} Portionen', '{{servings}} porzioni'],
  ['Ingredients', 'Ingredientes', 'Ingredientes', 'Ingrédients', 'Zutaten', 'Ingredienti'],
  ['Method', 'Modo de preparo', 'Preparación', 'Préparation', 'Zubereitung', 'Preparazione'],
  ['No recipe available', 'Receita indisponível', 'Receta no disponible', 'Recette indisponible', 'Kein Rezept verfügbar', 'Ricetta non disponibile'],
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
