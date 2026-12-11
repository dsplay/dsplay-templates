import Scene from './components/scene';
import BarH from './components/bar-h';
import BarV from './components/bar-v';
import Empty from './components/empty';

// Neomorphism: Roboto 400 and 700 (@font-face's are in fonts.sass; Oswald is never asked for)
export default {
  name: 'neo',
  Scene,
  BarH,
  BarV,
  Empty,
  fonts: [{ family: 'Roboto', weight: 400 }, { family: 'Roboto', weight: 700 }],
};
