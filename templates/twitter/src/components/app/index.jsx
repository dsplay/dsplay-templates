import { useEffect, useMemo } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { Loader, useConfig } from '@dsplay/react-template-utils';
import { CardSurface, EmptyCard as NeoEmpty } from '../neo/card';
import NeoPostLayer from '../neo/post-layer';
import NeoBarH from '../neo/bar-h';
import NeoBarV from '../neo/bar-v';
import ImpactEmpty from '../impact/empty';
import ImpactPostLayer from '../impact/post-layer';
import ImpactBarH from '../impact/bar-h';
import ImpactBarV from '../impact/bar-v';
import i18n from '../../i18n';
import ViewContext from '../../hooks/view-context';
import useSettings from '../../hooks/use-settings';
import useStage from '../../hooks/use-stage';
import useLogo from '../../hooks/use-logo';
import usePosts from '../../hooks/use-posts';
import useImages from '../../hooks/use-images';
import useCrossfade from '../../hooks/use-crossfade';
import { mediaItems, bestUrl } from '../../util/media';

// What each style mounts: only the DOM and the faces of the active style (the @font-face's of all are in fonts.sass)
const SKINS = {
  neo: {
    fonts: [{ family: 'Roboto', weight: 400 }, { family: 'Roboto', weight: 700 }],
    PostLayer: NeoPostLayer,
    BarH: NeoBarH,
    BarV: NeoBarV,
    Surface: CardSurface,
    Empty: NeoEmpty,
    // the bars keep the photo behind them
    photoOnBars: true,
  },
  impact: {
    fonts: [{ family: 'Oswald', weight: 700 }, { family: 'Roboto', weight: 700 }],
    PostLayer: ImpactPostLayer,
    BarH: ImpactBarH,
    BarV: ImpactBarV,
    Surface: null,
    Empty: ImpactEmpty,
    // the bars keep the flat plate: their text sits straight on it
    photoOnBars: false,
  },
};

function Screen() {
  const config = useConfig();
  const { i18n: i18nInstance } = useTranslation();
  const locale = String((config && config.locale) || 'en');
  const settings = useSettings();
  const stage = useStage();
  const company = useLogo(settings.companyLogo, settings.companyLogoUrl);
  const {
    user, post, nextPost, index,
  } = usePosts();
  const [lng] = locale.split('_');
  const { theme, style } = settings;
  const skin = SKINS[style];
  const { PostLayer, Surface, Empty } = skin;

  // background photo: the portrait one in portrait formats (landscape as the fallback, and the other way round)
  const portrait = stage.set === 'port' || stage.set === 'v';
  const wanted = (portrait ? settings.backgroundImagePortrait || settings.backgroundImage : settings.backgroundImage || settings.backgroundImagePortrait).trim();
  const bar = stage.set === 'h' || stage.set === 'v';
  const photoUrl = bar && !skin.photoOnBars ? '' : wanted;
  const photo = useImages(photoUrl ? [photoUrl] : []);
  const onPhoto = photo.ok.length > 0;

  // the next post's pictures are fetched while the current one is on screen (spec: preload the next)
  const upcoming = mediaItems(nextPost);
  useImages(upcoming.map((item) => item.src));

  useEffect(() => {
    i18nInstance.changeLanguage(lng);
  }, [i18nInstance, lng]);

  const view = useMemo(() => ({
    style, theme, stage, settings, user, locale, onPhoto, logos: { company },
  }), [style, theme, stage, settings, user, locale, onPhoto, company]);

  const key = post ? `${index}-${post.id}` : 'none';
  const layers = useCrossfade(key, post, settings.animationEnabled);

  // pictures of the first frame: the avatar, the first picture of the post and the photo (the Loader never waits more than 4 s)
  const firstPicture = post ? bestUrl((post.media || [])[0]) : '';
  const images = useMemo(() => [user && user.pic, firstPicture, photoUrl].filter(Boolean), [user, firstPicture, photoUrl]);

  const Bar = stage.set === 'h' ? skin.BarH : skin.BarV;
  const background = onPhoto ? { backgroundImage: `url("${photoUrl}")` } : {};

  return (
    <ViewContext.Provider value={view}>
      <Loader reveal fonts={skin.fonts} images={images}>
        <div
          className={`app style-${style} set-${stage.set}`}
          style={style === 'neo' ? { backgroundColor: theme.base, color: theme.text, ...background } : { backgroundColor: settings.plate, ...background }}
        >
          <div className="stage" style={{ width: `${stage.w}rem`, height: `${stage.h}rem` }}>
            {!bar && Surface && <Surface />}
            {!bar && !post && <Empty />}
            {layers.map((layer) => (
              <div key={layer.key} className={`layer${layer.leaving ? ' out' : (layer.first ? '' : ' in')}`}>
                {bar
                  ? <Bar post={layer.item} user={user} first={layer.first} />
                  : layer.item && <PostLayer post={layer.item} user={user} first={layer.first} />}
              </div>
            ))}
          </div>
          {settings.debug && <div className="debug">{`${stage.set} ${stage.remPx.toFixed(2)}px/rem`}</div>}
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
