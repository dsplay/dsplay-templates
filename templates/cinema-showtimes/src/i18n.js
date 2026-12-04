import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// The film texts (titles, genres, the age rating, the session labels) come from the answer as the source wrote them; only the template's own words are here.
const WORDS = {
  en: {
    Today: 'Today',
    Tickets: 'Tickets',
    min: 'min',
    Cinema: 'Cinema',
    'No sessions left today': 'No sessions left today',
    Sunday: 'Sunday',
    Monday: 'Monday',
    Tuesday: 'Tuesday',
    Wednesday: 'Wednesday',
    Thursday: 'Thursday',
    Friday: 'Friday',
    Saturday: 'Saturday',
  },
  pt: {
    Today: 'Hoje',
    Tickets: 'Ingressos',
    min: 'min',
    Cinema: 'Cinema',
    'No sessions left today': 'Não há mais sessões hoje',
    Sunday: 'Domingo',
    Monday: 'Segunda',
    Tuesday: 'Terça',
    Wednesday: 'Quarta',
    Thursday: 'Quinta',
    Friday: 'Sexta',
    Saturday: 'Sábado',
  },
  es: {
    Today: 'Hoy',
    Tickets: 'Entradas',
    min: 'min',
    Cinema: 'Cine',
    'No sessions left today': 'No quedan funciones hoy',
    Sunday: 'Domingo',
    Monday: 'Lunes',
    Tuesday: 'Martes',
    Wednesday: 'Miércoles',
    Thursday: 'Jueves',
    Friday: 'Viernes',
    Saturday: 'Sábado',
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
