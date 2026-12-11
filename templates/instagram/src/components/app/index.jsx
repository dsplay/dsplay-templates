import { useEffect, useMemo } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { Loader, useConfig, useMedia } from '@dsplay/react-template-utils';
import PostCard from '../post-card';
import { BarH, BarV } from '../post-bar';
import ImageOnlyPost from '../image-only';
import Rotator from '../rotator';
import Empty from '../empty';
import i18n from '../../i18n';
import ViewContext from '../../hooks/view-context';
import useSettings from '../../hooks/use-settings';
import useStage from '../../hooks/use-stage';
import useLogo from '../../hooks/use-logo';
import useImageOk from '../../hooks/use-image-ok';
import { reliefShadow } from '../../util/theme';
import { PAPER } from '../../util/plate';
import { LAYOUT, box } from '../../util/layout-neo';
import { mediaOf } from '../../util/post';
import './neo.sass';
import './impact.sass';

// @font-face's are in fonts.sass. Only the faces of the active style are listed (the other style's are never requested).
const FONTS = {
  neo: [{ family: 'Roboto', weight: 400 }, { family: 'Roboto', weight: 700 }],
  impact: [{ family: 'Oswald', weight: 700 }, { family: 'Roboto', weight: 700 }],
};

// neo: over a background photo the two relief shadows give way to one soft dark shadow (the light one vanishes on a photo)
const PHOTO_SHADOW = '0.6rem 0.6rem 1.4rem rgba(0,0,0,0.45)';

function Screen() {
  const config = useConfig();
  const { i18n: i18nInstance } = useTranslation();
  const locale = String((config && config.locale) || 'en');
  const [lng] = locale.split('_');
  const baseSettings = useSettings();
  const stage = useStage();
  const company = useLogo(baseSettings.companyLogo, baseSettings.companyLogoUrl);
  const {
    style, theme, plate, onPlate,
  } = baseSettings;
  const impact = style === 'impact';
  // no logo given, or the one given failed to load: there is no logo tile (nothing is drawn in its place)
  const settings = useMemo(
    () => ({ ...baseSettings, showLogo: baseSettings.showLogo && company.status !== 'none' }),
    [baseSettings, company.status],
  );

  const media = useMedia() || {};
  const data = (media.result && media.result.data) || {};
  const user = data.user || null;
  const rawPosts = data.posts;
  const duration = media.duration || 30000;
  const postCount = media.postCount || Math.max(1, Math.floor(duration / 10000));
  const imageOnly = settings.displayMode === 'image_only';

  // image_only skips the posts without media; if none has media it is the "no posts" screen
  const posts = useMemo(() => {
    const allPosts = Array.isArray(rawPosts) ? rawPosts : [];
    const usable = imageOnly ? allPosts.filter((post) => mediaOf(post).length > 0) : allPosts;
    return usable.slice(0, postCount);
  }, [rawPosts, imageOnly, postCount]);
  const pageDuration = Math.floor((duration - 500) / Math.max(1, posts.length));

  const set = stage.set;
  const bar = set === 'h' || set === 'v';
  const portrait = set === 'port' || (typeof window !== 'undefined' && window.innerHeight > window.innerWidth);
  const backgroundWanted = portrait && settings.backgroundImagePortrait ? settings.backgroundImagePortrait : settings.backgroundImage;
  const loadedBackground = useImageOk(backgroundWanted);
  // impact: the H and V bars are text straight on the plate, a background photo would make it unreadable: they keep the flat plate
  const backgroundUrl = impact && bar ? '' : loadedBackground;
  const view = useMemo(() => ({
    style, theme, plate, onPlate, stage, settings, logos: { company },
  }), [style, theme, plate, onPlate, stage, settings, company]);

  useEffect(() => {
    i18nInstance.changeLanguage(lng);
  }, [i18nInstance, lng]);

  const first = posts[0];
  const firstMedia = first ? mediaOf(first)[0] : null;
  const pic = (user && user.pic) || '';
  const images = useMemo(() => [pic, firstMedia && firstMedia.src].filter(Boolean), [pic, firstMedia]);

  const fullPhoto = imageOnly && !bar && posts.length > 0;
  const frame = !impact && !bar && !fullPhoto;

  let render;
  if (set === 'h') {
    render = (post) => <BarH post={post} user={user} locale={locale} />;
  } else if (set === 'v') {
    render = (post) => <BarV post={post} user={user} />;
  } else if (fullPhoto) {
    render = (post) => <ImageOnlyPost post={post} user={user} duration={pageDuration} />;
  } else {
    render = (post) => <PostCard post={post} user={user} duration={pageDuration} locale={locale} />;
  }

  const appStyle = impact
    ? { backgroundColor: bar && onPlate.paper ? PAPER : plate }
    : { backgroundColor: theme.base, color: theme.text };
  if (backgroundUrl) {
    appStyle.backgroundImage = `url("${backgroundUrl}")`;
  }
  const rotator = (
    <Rotator
      posts={posts}
      pageDuration={pageDuration}
      render={render}
      empty={bar ? render(null) : <Empty />}
    />
  );

  return (
    <ViewContext.Provider value={view}>
      <Loader reveal fonts={FONTS[style]} images={images}>
        <div className={`app style-${style} set-${set}${fullPhoto ? ' full-photo' : ''}`} style={appStyle}>
          {fullPhoto ? rotator : (
            <div className="stage" style={{ width: `${stage.w}rem`, height: `${stage.h}rem` }}>
              {frame && (
                <div
                  className="card"
                  style={{
                    ...box(LAYOUT[set].card),
                    backgroundColor: theme.base,
                    boxShadow: backgroundUrl ? PHOTO_SHADOW : reliefShadow(theme, 'elevated2'),
                  }}
                />
              )}
              {rotator}
            </div>
          )}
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
