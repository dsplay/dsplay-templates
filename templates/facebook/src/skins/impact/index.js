import Scene from './components/scene';
import BarH from './components/bar-h';
import BarV from './components/bar-v';
import Empty from './components/empty';

// Impact (brutalist): Oswald 700 and Roboto 700, the real bold faces (Roboto 400 is never asked for)
export default {
  name: 'impact',
  Scene,
  BarH,
  BarV,
  Empty,
  fonts: [{ family: 'Oswald', weight: 700 }, { family: 'Roboto', weight: 700 }],
};
