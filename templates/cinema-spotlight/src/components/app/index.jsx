import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Loader, useConfig, useScreenInfo } from '@dsplay/react-template-utils';
import Main from '../main';
import i18n from '../../i18n';
import './style.sass';

// @font-face's are in fonts.sass; the Loader waits for them before the first paint
const fonts = ['Roboto Regular', 'Roboto Medium', 'Roboto Bold', 'Oswald'];

function App() {
  const { screenFormat } = useScreenInfo();
  const { locale } = useConfig();
  const [lng] = (locale || 'en').split('_');

  useEffect(() => {
    i18n.changeLanguage(lng);
  }, [lng]);

  return (
    <I18nextProvider i18n={i18n}>
      <Loader reveal fonts={fonts}>
        <div className={`app fade-in ${screenFormat}`}>
          <Main />
        </div>
      </Loader>
    </I18nextProvider>
  );
}

export default App;
