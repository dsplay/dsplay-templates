import { createRoot } from 'react-dom/client';
import App from './components/app';
import './style.sass';
import './skins/neo/style.sass';
import './skins/impact/style.sass';
import './fonts.sass';

const container = document.getElementById('root');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(<App />);
