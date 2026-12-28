import { createRoot } from 'react-dom/client';
import App from './components/app';
// the page base, the entrance fade and the idle motions, the same as the western horoscope's
import '@horoscope/style.sass';

const container = document.getElementById('root');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(<App />);
