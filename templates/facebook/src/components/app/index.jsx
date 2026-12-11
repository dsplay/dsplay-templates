import { useEffect, useMemo } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { Loader, useConfig, useMedia } from '@dsplay/react-template-utils';
import Deck from '../deck';
import i18n from '../../i18n';
import ViewContext from '../../hooks/view-context';
import useSettings from '../../hooks/use-settings';
import useStage from '../../hooks/use-stage';
import useLogo from '../../hooks/use-logo';
import neo from '../../skins/neo';
import impact from '../../skins/impact';
import { reliefShadow } from '../../skins/neo/theme';
import { PAPER } from '../../skins/impact/ink';
import { mediaOf } from '../../util/post';
import { box, LAYOUT } from '../../skins/neo/layout';
import './style.sass';

// @font-face's are in fonts.sass; each skin lists the faces it uses, and only those are waited for
const SKINS = { neo, impact };

function dataOf(media) {
  const data = media && media.result && media.result.data ? media.result.data : {};
  const posts = Array.isArray(data.posts) ? data.posts.filter((post) => post && typeof post === 'object') : [];
  return { user: data.user || null, posts };
}

function Screen() {
  const config = useConfig();
  const media = useMedia();
  const { i18n: i18nInstance } = useTranslation();
  const locale = String((config && config.locale) || 'en');
  const settings = useSettings();
  const stage = useStage();
  const company = useLogo(settings.companyLogo, settings.companyLogoUrl);
  const [lng] = locale.split('_');
  const skin = SKINS[settings.style];
  const impactStyle = settings.style === 'impact';
  const { theme } = settings;
  const { user, posts: all } = dataOf(media);
  const duration = Number(media && media.duration) || 10000;
  const count = Math.max(1, Math.min(all.length, Number(media && media.postCount) || Math.max(1, Math.floor(duration / 10000))));
  const posts = useMemo(() => all.slice(0, count), [all, count]);
  const pageDuration = Math.max(2000, Math.floor((duration - 500) / Math.max(1, posts.length)));

  useEffect(() => {
    i18nInstance.changeLanguage(lng);
  }, [i18nInstance, lng]);

  // the first frame waits for the user's picture and the first photo (the logo never blocks: useLogo has an 8 s limit)
  const first = posts[0];
  const firstPhoto = first ? (mediaOf(first, 1)[0] || {}).src : '';
  const pic = user && user.pic ? String(user.pic) : '';

  const view = useMemo(() => ({
    skin, theme, stage, settings, locale, lng, logos: { company },
  }), [skin, theme, stage, settings, locale, lng, company]);

  const bar = stage.set === 'h' || stage.set === 'v';
  const portrait = stage.set === 'port' || stage.set === 'v';
  const photo = (portrait ? settings.backgroundImagePortrait || settings.backgroundImage : settings.backgroundImage || settings.backgroundImagePortrait);
  // the background photo is waited for with the rest, so the first frame is never the plate without it (a photo that fails leaves the plate)
  const images = useMemo(() => [pic, firstPhoto, bar ? '' : photo].filter(Boolean), [pic, firstPhoto, bar, photo]);

  let rootStyle;
  let cardStyle = null;
  if (impactStyle) {
    // the photo REPLACES the plate (no veil: the text lives in opaque blocks)
    rootStyle = { backgroundColor: bar && settings.plateIsUnreadable ? PAPER : settings.plate };
  } else {
    rootStyle = { backgroundColor: theme.base, color: theme.text };
    const card = !bar && LAYOUT[stage.set].card;
    cardStyle = card ? {
      ...box(card),
      backgroundColor: theme.base,
      borderRadius: '3rem',
      // on a photo the light shadow vanishes: one soft dark shadow instead
      boxShadow: photo ? '0.6rem 0.6rem 1.4rem rgba(0,0,0,.45)' : reliefShadow(theme, 'elevated2'),
    } : null;
  }

  return (
    <ViewContext.Provider value={view}>
      <Loader reveal fonts={skin.fonts} images={images}>
        <div className={`app style-${settings.style} set-${stage.set}`} style={rootStyle}>
          {photo && !bar && <div className="photo" style={{ backgroundImage: `url("${photo}")` }} />}
          <div className="stage" style={{ width: `${stage.w}rem`, height: `${stage.h}rem` }}>
            {cardStyle && <div className="card" style={cardStyle} />}
            {posts.length > 0
              ? <Deck user={user} posts={posts} pageDuration={pageDuration} />
              : <skin.Empty enter />}
          </div>
        </div>
      </Loader>
    </ViewContext.Provider>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Screen />
    </I18nextProvider>
  );
}

export default App;
