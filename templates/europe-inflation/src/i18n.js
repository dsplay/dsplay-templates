import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Every key is the English text itself, and every language (en, pt, es, fr, de, it) maps all of them.
// The content comes from the answer of the gateway, in its own language; these are only the words around it.
// Each row is [key, pt, es, fr, de, it]; the English text is the key.
const ROWS = [
  ['Euro area', 'Zona do euro', 'Zona euro', 'Zone euro', 'Euroraum', 'Area euro'],
  ['European Union', 'União Europeia', 'Unión Europea', 'Union européenne', 'Europäische Union', 'Unione europea'],
  ['Austria', 'Áustria', 'Austria', 'Autriche', 'Österreich', 'Austria'],
  ['Belgium', 'Bélgica', 'Bélgica', 'Belgique', 'Belgien', 'Belgio'],
  ['Bulgaria', 'Bulgária', 'Bulgaria', 'Bulgarie', 'Bulgarien', 'Bulgaria'],
  ['Croatia', 'Croácia', 'Croacia', 'Croatie', 'Kroatien', 'Croazia'],
  ['Cyprus', 'Chipre', 'Chipre', 'Chypre', 'Zypern', 'Cipro'],
  ['Czechia', 'Chéquia', 'Chequia', 'Tchéquie', 'Tschechien', 'Cechia'],
  ['Denmark', 'Dinamarca', 'Dinamarca', 'Danemark', 'Dänemark', 'Danimarca'],
  ['Estonia', 'Estônia', 'Estonia', 'Estonie', 'Estland', 'Estonia'],
  ['Finland', 'Finlândia', 'Finlandia', 'Finlande', 'Finnland', 'Finlandia'],
  ['France', 'França', 'Francia', 'France', 'Frankreich', 'Francia'],
  ['Germany', 'Alemanha', 'Alemania', 'Allemagne', 'Deutschland', 'Germania'],
  ['Greece', 'Grécia', 'Grecia', 'Grèce', 'Griechenland', 'Grecia'],
  ['Hungary', 'Hungria', 'Hungría', 'Hongrie', 'Ungarn', 'Ungheria'],
  ['Iceland', 'Islândia', 'Islandia', 'Islande', 'Island', 'Islanda'],
  ['Ireland', 'Irlanda', 'Irlanda', 'Irlande', 'Irland', 'Irlanda'],
  ['Italy', 'Itália', 'Italia', 'Italie', 'Italien', 'Italia'],
  ['Latvia', 'Letônia', 'Letonia', 'Lettonie', 'Lettland', 'Lettonia'],
  ['Lithuania', 'Lituânia', 'Lituania', 'Lituanie', 'Litauen', 'Lituania'],
  ['Luxembourg', 'Luxemburgo', 'Luxemburgo', 'Luxembourg', 'Luxemburg', 'Lussemburgo'],
  ['Malta', 'Malta', 'Malta', 'Malte', 'Malta', 'Malta'],
  ['Netherlands', 'Países Baixos', 'Países Bajos', 'Pays-Bas', 'Niederlande', 'Paesi Bassi'],
  ['Norway', 'Noruega', 'Noruega', 'Norvège', 'Norwegen', 'Norvegia'],
  ['Poland', 'Polônia', 'Polonia', 'Pologne', 'Polen', 'Polonia'],
  ['Portugal', 'Portugal', 'Portugal', 'Portugal', 'Portugal', 'Portogallo'],
  ['Romania', 'Romênia', 'Rumanía', 'Roumanie', 'Rumänien', 'Romania'],
  ['Slovakia', 'Eslováquia', 'Eslovaquia', 'Slovaquie', 'Slowakei', 'Slovacchia'],
  ['Slovenia', 'Eslovênia', 'Eslovenia', 'Slovénie', 'Slowenien', 'Slovenia'],
  ['Spain', 'Espanha', 'España', 'Espagne', 'Spanien', 'Spagna'],
  ['Sweden', 'Suécia', 'Suecia', 'Suède', 'Schweden', 'Svezia'],
  ['Switzerland', 'Suíça', 'Suiza', 'Suisse', 'Schweiz', 'Svizzera'],
  ['Up from {{value}} in {{month}}', 'Acima de {{value}} em {{month}}', 'Sube desde {{value}} en {{month}}', 'En hausse par rapport à {{value}} en {{month}}', 'Gestiegen von {{value}} im {{month}}', 'In aumento da {{value}} di {{month}}'],
  ['Down from {{value}} in {{month}}', 'Abaixo de {{value}} em {{month}}', 'Baja desde {{value}} en {{month}}', 'En baisse par rapport à {{value}} en {{month}}', 'Gesunken von {{value}} im {{month}}', 'In calo da {{value}} di {{month}}'],
  ['Unchanged since {{month}}', 'Igual a {{month}}', 'Sin cambios desde {{month}}', 'Inchangé depuis {{month}}', 'Unverändert seit {{month}}', 'Invariato da {{month}}'],
  ['Inflation in Europe', 'Inflação na Europa', 'Inflación en Europa', 'Inflation en Europe', 'Inflation in Europa', 'Inflazione in Europa'],
  ['Annual rate, {{month}} {{year}}', 'Taxa em 12 meses, {{month}} {{year}}', 'Tasa interanual, {{month}} {{year}}', 'Taux annuel, {{month}} {{year}}', 'Jahresrate, {{month}} {{year}}', 'Tasso annuo, {{month}} {{year}}'],
  ['Same month, elsewhere', 'Mesmo mês, outros países', 'Mismo mes, otros países', 'Même mois, ailleurs', 'Gleicher Monat, andernorts', 'Stesso mese, altrove'],
  ['Source: Eurostat (HICP)', 'Fonte: Eurostat (IHPC)', 'Fuente: Eurostat (IPCA)', 'Source : Eurostat (IPCH)', 'Quelle: Eurostat (HVPI)', 'Fonte: Eurostat (IPCA)'],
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
