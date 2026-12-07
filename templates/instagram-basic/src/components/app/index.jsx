import { useEffect, useLayoutEffect, useContext } from 'react';
import { I18nextProvider } from 'react-i18next';
import {
  Loader, useConfig, useMedia, useTemplateVal, useTemplateBoolVal, LoaderContext,
} from '@dsplay/react-template-utils';
import Posts from '../posts';
import i18n from '../../i18n';
import useBodyBackground from '../../hooks/use-body-background';
import logo from '../../images/ig-logo.png';

// Kept out of the share of the media's duration: the page loads before this clock starts, so without it the last page is cut short.
const END_RESERVE_MS = 2500;

// fonts to preload
// @font-face's must be defined in fonts.css or another in-use style file
const fonts = [
  'Roboto',
  'Oswald',
];

function Content() {
  const { ready } = useContext(LoaderContext);

  // The fade starts when the Loader reveals the template: started at mount it would run while the template is still hidden.
  useEffect(() => {
    if (ready) document.querySelector('.App').classList.add('fadeIn');
  }, [ready]);

  const showLogo = useTemplateBoolVal('show_instagram_icon', true);
  const showInfo = useTemplateBoolVal('show_info', true);
  const primaryColor = useTemplateVal('primary_color', 'white');

  const { orientation, width, height } = useConfig();

  const {
    result: {
      data: {
        user,
        posts,
      },
    },
    duration,
    postCount = Math.max(1, Math.floor(duration / 10000)),
  } = useMedia();


  useLayoutEffect(() => {
    document.querySelector('.App').style.opacity = 1;
    document.body.style.color = primaryColor;
  }, [primaryColor]);

  const selectedPosts = posts.slice(0, postCount);
  const pageDuration = Math.floor((duration - END_RESERVE_MS) / Math.max(1, selectedPosts.length));

  return (
    <div className={`App ${showInfo ? '' : 'no-info'}`}>
      {
        showLogo && showInfo
        && <img className="logo" alt="logo" src={logo} />
      }
      <div className="debug">{orientation}({width}x{height})</div>
      <Posts user={user} posts={selectedPosts} pageDuration={pageDuration} />
    </div>
  );
}

function App() {
  useBodyBackground();
  const { locale } = useConfig();
  const [lng] = (locale || 'en').split('_');
  const horizontalBackground = useTemplateVal('bg_horizontal');
  const verticalBackground = useTemplateVal('bg_vertical');
  const { result: { data: { user: { pic } = {} } = {} } = {} } = useMedia();

  useEffect(() => {
    i18n.changeLanguage(lng);
  }, [lng]);

  // images to preload
  const images = [horizontalBackground, verticalBackground, pic];

  return (
    <I18nextProvider i18n={i18n}>
      <Loader
        reveal
        fonts={fonts}
        images={images}
      >
        <Content />
      </Loader>
    </I18nextProvider>
  );
}

export default App;
