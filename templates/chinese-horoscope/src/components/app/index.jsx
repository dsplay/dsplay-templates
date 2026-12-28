import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Loader, useConfig } from '@dsplay/react-template-utils';
import { FONTS } from '@style';
import { lngOf } from '@horoscope/lib/model';
import '@horoscope/components/app/style.sass';
import './motion.sass';
import Main from '../main';
import i18n from '../../i18n';

function App() {
  const { locale } = useConfig();
  const lng = lngOf(locale);

  // In an effect, not in the render body: changing the language updates every component that uses
  // useTranslation, and doing that while rendering loops ("Maximum update depth exceeded").
  useEffect(() => {
    i18n.changeLanguage(lng);
  }, [lng]);

  return (
    <I18nextProvider i18n={i18n}>
      <Loader
        reveal
        // the style's own fonts; their @font-face's are in the western horoscope's fonts.sass of the same style
        fonts={FONTS}
        images={[]}
      >
        <div className="app fade-in">
          <Main />
        </div>
      </Loader>
    </I18nextProvider>
  );
}

export default App;
