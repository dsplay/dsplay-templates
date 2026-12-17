import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Texts of the template's own screen. The post (text, names, numbers) comes from the media and is never translated.
const resources = {
  en: {
    'No posts at the moment': 'No posts at the moment',
    Instagram: 'Instagram',
    Likes: 'Likes',
    Comments: 'Comments',
    Company: 'Company',
    'Video post': 'Video post',
  },
  pt: {
    'No posts at the moment': 'Sem publicações no momento',
    Instagram: 'Instagram',
    Likes: 'Curtidas',
    Comments: 'Comentários',
    Company: 'Empresa',
    'Video post': 'Publicação em vídeo',
  },
  es: {
    'No posts at the moment': 'Sin publicaciones por el momento',
    Instagram: 'Instagram',
    Likes: 'Me gusta',
    Comments: 'Comentarios',
    Company: 'Empresa',
    'Video post': 'Publicación en vídeo',
  },
  it: {
    'No posts at the moment': 'Nessun post al momento',
    Instagram: 'Instagram',
    Likes: 'Mi piace',
    Comments: 'Commenti',
    Company: 'Azienda',
    'Video post': 'Post video',
  },
  de: {
    'No posts at the moment': 'Derzeit keine Beiträge',
    Instagram: 'Instagram',
    Likes: 'Gefällt mir',
    Comments: 'Kommentare',
    Company: 'Unternehmen',
    'Video post': 'Videobeitrag',
  },
  nl: {
    'No posts at the moment': 'Momenteel geen berichten',
    Instagram: 'Instagram',
    Likes: 'Likes',
    Comments: 'Reacties',
    Company: 'Bedrijf',
    'Video post': 'Videobericht',
  },
};

// i18next's default export is the same instance whose methods (use/init/...) are
// individually re-exported by name, so this is a known false positive.
// eslint-disable-next-line import/no-named-as-default-member
i18n
  .use(LanguageDetector)
  .init({
    resources: Object.keys(resources).reduce((all, lng) => ({ ...all, [lng]: { translations: resources[lng] } }), {}),
    fallbackLng: 'en',
    debug: false,
    ns: ['translations'],
    defaultNS: 'translations',
    keySeparator: false, // we use content as keys
    interpolation: {
      escapeValue: false, // not needed for react!!
    },
  });

export default i18n;
