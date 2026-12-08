import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// The film texts (titles, genres, the age rating) come from the answer as the source wrote them; only the template's own words are here.
const WORDS = {
  en: {
    Cast: 'Cast',
    Trailer: 'Trailer',
    Tickets: 'Tickets',
    min: 'min',
    Cinema: 'Cinema',
    'Now playing': 'Now playing',
    'Coming soon': 'Coming soon',
    Premiere: 'Premiere',
    'Tickets at': 'Buy at',
    'No films showing': 'No films showing',
  },
  pt: {
    Cast: 'Elenco',
    Trailer: 'Trailer',
    Tickets: 'Ingressos',
    min: 'min',
    Cinema: 'Cinema',
    'Now playing': 'Em cartaz',
    'Coming soon': 'Em breve',
    Premiere: 'Estreia',
    'Tickets at': 'Compre no',
    'No films showing': 'Nenhum filme em cartaz',
  },
  es: {
    Cast: 'Reparto',
    Trailer: 'Tráiler',
    Tickets: 'Entradas',
    min: 'min',
    Cinema: 'Cine',
    'Now playing': 'En cartelera',
    'Coming soon': 'Próximamente',
    Premiere: 'Estreno',
    'Tickets at': 'Compra en',
    'No films showing': 'Ninguna película en cartelera',
  },
};

// i18next's default export is the same instance whose methods (use/init/...) are
// individually re-exported by name, so this is a known false positive.
// eslint-disable-next-line import/no-named-as-default-member
i18n
  .use(LanguageDetector)
  .init({
    resources: Object.fromEntries(Object.entries(WORDS).map(([lng, translations]) => [lng, { translations }])),
    fallbackLng: { default: ['en'] },
    ns: ['translations'],
    defaultNS: 'translations',
    keySeparator: false, // we use content as keys
    interpolation: { escapeValue: false },
    react: { wait: true },
  });

export default i18n;
