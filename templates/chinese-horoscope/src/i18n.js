// Every key is the English text itself, except the elements inside the name of a year ("Fire (year)"), which some languages write in another form.
// The words this template has in common with the western horoscope (Love, Work, Health, lucky number and colour, colours, month names, the notice…) come
// from its i18n; the rows below are this template's own, [key, pt, es, fr, de, it].
import i18n from '@horoscope/i18n';

const ROWS = [
  ['Daily Chinese horoscope', 'Horóscopo chinês do dia', 'Horóscopo chino del día', 'Horoscope chinois du jour', 'Chinesisches Tageshoroskop', 'Oroscopo cinese del giorno'],
  ['Yearly Chinese horoscope', 'Horóscopo chinês do ano', 'Horóscopo chino del año', 'Horoscope chinois de l’année', 'Chinesisches Jahreshoroskop', 'Oroscopo cinese dell’anno'],
  ['Chinese horoscope {{year}}', 'Horóscopo chinês {{year}}', 'Horóscopo chino {{year}}', 'Horoscope chinois {{year}}', 'Chinesisches Horoskop {{year}}', 'Oroscopo cinese {{year}}'],
  ['Born in {{years}}', 'Nascidos em {{years}}', 'Nacidos en {{years}}', 'Nés en {{years}}', 'Jahrgänge {{years}}', 'Nati nel {{years}}'],
  ['{{element}} element', 'Elemento {{element}}', 'Elemento {{element}}', 'Élément {{element}}', 'Element {{element}}', 'Elemento {{element}}'],
  ['The twelve animals', 'Os doze animais', 'Los doce animales', 'Les douze animaux', 'Die zwölf Tiere', 'I dodici animali'],
  ['Born in January or February? You may belong to the previous animal.', 'Nasceu em janeiro ou fevereiro? Seu signo pode ser o animal anterior.', '¿Naciste en enero o febrero? Puede que te corresponda el animal anterior.', 'Né en janvier ou février ? Votre signe est peut-être l’animal précédent.', 'Im Januar oder Februar geboren? Dann gilt vielleicht das vorige Tier.', 'Sei nato a gennaio o febbraio? Il tuo segno può essere l’animale precedente.'],
  ['January or February birthday? Maybe the previous animal.', 'Nasceu em janeiro ou fevereiro? Talvez o animal anterior.', '¿Nacido en enero o febrero? Quizá el animal anterior.', 'Né en janvier ou février ? Peut-être l’animal précédent.', 'Januar/Februar geboren? Vielleicht das vorige Tier.', 'Nato a gennaio o febbraio? Forse l’animale precedente.'],
  ['Wood', 'Madeira', 'Madera', 'Bois', 'Holz', 'Legno'],
  ['Metal', 'Metal', 'Metal', 'Métal', 'Metall', 'Metallo'],
  ['Wood (year)', 'Madeira', 'Madera', 'de Bois', 'Holz', 'di Legno'],
  ['Fire (year)', 'Fogo', 'Fuego', 'de Feu', 'Feuer', 'di Fuoco'],
  ['Earth (year)', 'Terra', 'Tierra', 'de Terre', 'Erde', 'di Terra'],
  ['Metal (year)', 'Metal', 'Metal', 'de Métal', 'Metall', 'di Metallo'],
  ['Water (year)', 'Água', 'Agua', 'd’Eau', 'Wasser', 'd’Acqua'],
  ['Rat', 'Rato', 'Rata', 'Rat', 'Ratte', 'Topo'],
  ['Ox', 'Boi', 'Buey', 'Buffle', 'Büffel', 'Bufalo'],
  ['Tiger', 'Tigre', 'Tigre', 'Tigre', 'Tiger', 'Tigre'],
  ['Rabbit', 'Coelho', 'Conejo', 'Lapin', 'Hase', 'Coniglio'],
  ['Dragon', 'Dragão', 'Dragón', 'Dragon', 'Drache', 'Drago'],
  ['Snake', 'Serpente', 'Serpiente', 'Serpent', 'Schlange', 'Serpente'],
  ['Horse', 'Cavalo', 'Caballo', 'Cheval', 'Pferd', 'Cavallo'],
  ['Goat', 'Cabra', 'Cabra', 'Chèvre', 'Ziege', 'Capra'],
  ['Monkey', 'Macaco', 'Mono', 'Singe', 'Affe', 'Scimmia'],
  ['Rooster', 'Galo', 'Gallo', 'Coq', 'Hahn', 'Gallo'],
  ['Dog', 'Cão', 'Perro', 'Chien', 'Hund', 'Cane'],
  ['Pig', 'Porco', 'Cerdo', 'Cochon', 'Schwein', 'Maiale'],
  ['Year of the {{element}} Rat', 'Ano do Rato de {{element}}', 'Año de la Rata de {{element}}', 'Année du Rat {{element}}', 'Jahr der {{element}}-Ratte', 'Anno del Topo {{element}}'],
  ['Year of the {{element}} Ox', 'Ano do Boi de {{element}}', 'Año del Buey de {{element}}', 'Année du Buffle {{element}}', 'Jahr des {{element}}-Büffels', 'Anno del Bufalo {{element}}'],
  ['Year of the {{element}} Tiger', 'Ano do Tigre de {{element}}', 'Año del Tigre de {{element}}', 'Année du Tigre {{element}}', 'Jahr des {{element}}-Tigers', 'Anno della Tigre {{element}}'],
  ['Year of the {{element}} Rabbit', 'Ano do Coelho de {{element}}', 'Año del Conejo de {{element}}', 'Année du Lapin {{element}}', 'Jahr des {{element}}-Hasen', 'Anno del Coniglio {{element}}'],
  ['Year of the {{element}} Dragon', 'Ano do Dragão de {{element}}', 'Año del Dragón de {{element}}', 'Année du Dragon {{element}}', 'Jahr des {{element}}-Drachen', 'Anno del Drago {{element}}'],
  ['Year of the {{element}} Snake', 'Ano da Serpente de {{element}}', 'Año de la Serpiente de {{element}}', 'Année du Serpent {{element}}', 'Jahr der {{element}}-Schlange', 'Anno del Serpente {{element}}'],
  ['Year of the {{element}} Horse', 'Ano do Cavalo de {{element}}', 'Año del Caballo de {{element}}', 'Année du Cheval {{element}}', 'Jahr des {{element}}-Pferdes', 'Anno del Cavallo {{element}}'],
  ['Year of the {{element}} Goat', 'Ano da Cabra de {{element}}', 'Año de la Cabra de {{element}}', 'Année de la Chèvre {{element}}', 'Jahr der {{element}}-Ziege', 'Anno della Capra {{element}}'],
  ['Year of the {{element}} Monkey', 'Ano do Macaco de {{element}}', 'Año del Mono de {{element}}', 'Année du Singe {{element}}', 'Jahr des {{element}}-Affen', 'Anno della Scimmia {{element}}'],
  ['Year of the {{element}} Rooster', 'Ano do Galo de {{element}}', 'Año del Gallo de {{element}}', 'Année du Coq {{element}}', 'Jahr des {{element}}-Hahns', 'Anno del Gallo {{element}}'],
  ['Year of the {{element}} Dog', 'Ano do Cão de {{element}}', 'Año del Perro de {{element}}', 'Année du Chien {{element}}', 'Jahr des {{element}}-Hundes', 'Anno del Cane {{element}}'],
  ['Year of the {{element}} Pig', 'Ano do Porco de {{element}}', 'Año del Cerdo de {{element}}', 'Année du Cochon {{element}}', 'Jahr des {{element}}-Schweins', 'Anno del Maiale {{element}}'],
];

const LANGUAGES = ['en', 'pt', 'es', 'fr', 'de', 'it'];

/** The rows as resources by language; English is the key without the "(year)" mark. */
export const RESOURCES = {};
LANGUAGES.forEach((lng, i) => {
  RESOURCES[lng] = {};
  ROWS.forEach((row) => { RESOURCES[lng][row[0]] = i === 0 ? row[0].replace(' (year)', '') : row[i]; });
  i18n.addResourceBundle(lng, 'translations', RESOURCES[lng], true, true);
});

export default i18n;
