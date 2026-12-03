import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Texts of the template's own screen (post content comes from the media, never translated).
const resources = {
  en: {
    'No posts at the moment': 'No posts at the moment',
    'Facebook': 'Facebook',
    'Reactions': 'Reactions',
    'Comments': 'Comments',
    'Shares': 'Shares',
    'Video': 'Video',
    'QR code of the post': 'QR code of the post',
    'Company': 'Company',
  },
  pt: {
    'No posts at the moment': 'Sem publicações no momento',
    'Facebook': 'Facebook',
    'Reactions': 'Reações',
    'Comments': 'Comentários',
    'Shares': 'Compartilhamentos',
    'Video': 'Vídeo',
    'QR code of the post': 'QR code da publicação',
    'Company': 'Empresa',
  },
  es: {
    'No posts at the moment': 'Sin publicaciones por el momento',
    'Facebook': 'Facebook',
    'Reactions': 'Reacciones',
    'Comments': 'Comentarios',
    'Shares': 'Compartidos',
    'Video': 'Vídeo',
    'QR code of the post': 'Código QR de la publicación',
    'Company': 'Empresa',
  },
  it: {
    'No posts at the moment': 'Nessun post al momento',
    'Facebook': 'Facebook',
    'Reactions': 'Reazioni',
    'Comments': 'Commenti',
    'Shares': 'Condivisioni',
    'Video': 'Video',
    'QR code of the post': 'Codice QR del post',
    'Company': 'Azienda',
  },
  de: {
    'No posts at the moment': 'Derzeit keine Beiträge',
    'Facebook': 'Facebook',
    'Reactions': 'Reaktionen',
    'Comments': 'Kommentare',
    'Shares': 'Geteilt',
    'Video': 'Video',
    'QR code of the post': 'QR-Code des Beitrags',
    'Company': 'Unternehmen',
  },
  nl: {
    'No posts at the moment': 'Momenteel geen berichten',
    'Facebook': 'Facebook',
    'Reactions': 'Reacties',
    'Comments': 'Reacties op het bericht',
    'Shares': 'Gedeeld',
    'Video': 'Video',
    'QR code of the post': 'QR-code van het bericht',
    'Company': 'Bedrijf',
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
