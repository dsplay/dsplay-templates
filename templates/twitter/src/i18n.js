import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Texts of the template's own screen (the post, the name and the numbers come from the media, never translated).
const resources = {
  en: {
    'No posts at the moment': 'No posts at the moment',
    X: 'X',
    Likes: 'Likes',
    Reposts: 'Reposts',
    Company: 'Company',
  },
  pt: {
    'No posts at the moment': 'Sem publicações no momento',
    X: 'X',
    Likes: 'Curtidas',
    Reposts: 'Reposts',
    Company: 'Empresa',
  },
  es: {
    'No posts at the moment': 'Sin publicaciones por el momento',
    X: 'X',
    Likes: 'Me gusta',
    Reposts: 'Reposts',
    Company: 'Empresa',
  },
  it: {
    'No posts at the moment': 'Nessun post al momento',
    X: 'X',
    Likes: 'Mi piace',
    Reposts: 'Repost',
    Company: 'Azienda',
  },
  de: {
    'No posts at the moment': 'Derzeit keine Beiträge',
    X: 'X',
    Likes: 'Gefällt mir',
    Reposts: 'Reposts',
    Company: 'Unternehmen',
  },
  nl: {
    'No posts at the moment': 'Momenteel geen berichten',
    X: 'X',
    Likes: 'Likes',
    Reposts: 'Reposts',
    Company: 'Bedrijf',
  },
};

i18n
  .use(LanguageDetector)
  .init({
    resources: Object.keys(resources).reduce((acc, lng) => ({ ...acc, [lng]: { translation: resources[lng] } }), {}),
    fallbackLng: 'en',
    keySeparator: false,
    debug: false,
    interpolation: { escapeValue: false },
  });

export default i18n;
