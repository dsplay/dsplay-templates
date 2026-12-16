import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import ImageLoader from '../image-loader/image-loader';
import FontLoader from '../font-loader/font-loader';
import LoaderContext from './loader-context';
import { wait } from '../../utils/time';

const style = {
  position: 'absolute',
  // Anchored: without an offset the wrapper sits at its static position, inside the body's padding, and overflows the screen by that padding.
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  overflow: 'hidden',
  margin: 0,
};

const defaultTasks = [];

const hiddenStyle = { ...style, visibility: 'hidden' };

/** Longest time (ms) `reveal` waits for the fonts before showing the text anyway. */
const DEFAULT_REVEAL_TIMEOUT = 4000;

/** Longest time (ms) `reveal` waits for the images before showing the layout anyway: they are local files, and a broken one must not hold the screen. */
const DEFAULT_LAYOUT_TIMEOUT = 1500;

/**
 * The text of a template whose fonts are not in yet: drawn, but nearly transparent. Drawn (not
 * `transparent`, which a browser may skip) so the glyphs are already rasterized when the text
 * appears, and the TV does not paint it coarse first. Borders keep their colour; the text of an
 * SVG is not covered (it takes its colour from `fill`).
 */
const HIDE_TEXT_CSS = '.dsplay-reveal:not(.dsplay-text-ready) *{-webkit-text-fill-color:rgba(0,0,0,.01)!important;text-shadow:none!important}';

/**
 * Shows a placeholder while fonts and images preload (and any extra `tasks` resolve), then
 * renders its children wrapped in a `LoaderContext.Provider` exposing the tasks' results.
 * @param {object} props
 * @param {string[]} [props.fonts] - Font family names to preload, see `FontLoader`
 * @param {string[]} [props.images] - Image URLs to preload, see `ImageLoader`
 * @param {React.ReactNode} [props.placeholder] - Shown while loading
 * @param {React.ReactNode} props.children - Rendered once loading finishes
 * @param {number} [props.minDuration] - Minimum time (ms) the placeholder stays visible
 * @param {boolean} [props.reveal] - Reveal mode: no placeholder and no minimum time. The tasks are
 * awaited first, then `children` are mounted but kept hidden (`visibility: hidden`, so they still
 * lay out and measure) while the images load, and then the layout is shown with the class
 * `dsplay-ready` on the wrapper (and `ready: true` on `LoaderContext`). Start an entrance
 * animation from that class: `.dsplay-ready .title { animation: ... both }`. The text waits for
 * the fonts apart: until they are in it is drawn nearly transparent, and the class
 * `dsplay-text-ready` marks the moment it shows. The layout is up as soon as the images are, so
 * a font that takes a second does not leave the screen empty
 * @param {number} [props.revealTimeout] - Reveal mode only: longest time (ms) to wait for the
 * fonts before showing the text anyway
 * @param {number} [props.layoutTimeout] - Reveal mode only: longest time (ms) to wait for the
 * images before showing the layout anyway, so a broken image never blocks the media
 * @param {Promise<unknown>[]} [props.tasks] - Extra promises to await before loading finishes. A
 * rejected task no longer keeps the placeholder stuck forever: it settles as `undefined` in
 * `tasksResults` at that same index, with the rejection reason exposed in parallel via
 * `tasksErrors`, both on `LoaderContext`
 * @returns {React.ReactElement}
 */
function Loader({
  fonts,
  images,
  placeholder = <div>loading...</div>,
  children,
  minDuration = 0,
  reveal = false,
  revealTimeout = DEFAULT_REVEAL_TIMEOUT,
  layoutTimeout = DEFAULT_LAYOUT_TIMEOUT,
  tasks = defaultTasks,
}) {
  const [loadingMin, setLoadingMin] = useState(true);
  const [loadingFonts, setLoadingFonts] = useState(true);
  const [loadingImages, setLoadingImages] = useState(true);
  const [tasksResults, setTasksResults] = useState();
  const [tasksErrors, setTasksErrors] = useState();

  const handleImagesLoad = useCallback(() => {
    setLoadingImages(false);
  }, []);

  const handleFontsLoad = useCallback(() => {
    setLoadingFonts(false);
  }, []);

  useEffect(() => {
    if (loadingMin) {
      (async () => {
        const [, ...settledTasks] = await Promise.allSettled([
          wait(minDuration),
          ...tasks,
        ]);
        setTasksResults(settledTasks.map(
          (task) => (task.status === 'fulfilled' ? task.value : undefined),
        ));
        setTasksErrors(settledTasks.map(
          (task) => (task.status === 'rejected' ? task.reason : undefined),
        ));
        setLoadingMin(false);
        // console.log('min loading time passed', loadingMin, minLoadingTime, tasks);
      })();
    }
  }, [loadingMin, minDuration, tasks]);

  const [textTimedOut, setTextTimedOut] = useState(false);
  const [layoutTimedOut, setLayoutTimedOut] = useState(false);

  useEffect(() => {
    if (!reveal) return undefined;
    const textTimer = setTimeout(() => setTextTimedOut(true), revealTimeout);
    const layoutTimer = setTimeout(() => setLayoutTimedOut(true), layoutTimeout);
    return () => {
      clearTimeout(textTimer);
      clearTimeout(layoutTimer);
    };
  }, [reveal, revealTimeout, layoutTimeout]);

  const revealed = !loadingMin && (!loadingImages || layoutTimedOut);
  const textRevealed = !loadingMin && (!loadingFonts || textTimedOut);

  const context = useMemo(() => ({
    tasksResults,
    tasksErrors,
    ready: revealed,
  }), [tasksResults, tasksErrors, revealed]);

  if (reveal) {
    if (loadingMin) return <div style={hiddenStyle} />;
    const classes = ['dsplay-reveal'];
    if (revealed) classes.push('dsplay-ready');
    if (textRevealed) classes.push('dsplay-text-ready');
    return (
      <LoaderContext.Provider value={context}>
        {!textRevealed && <style>{HIDE_TEXT_CSS}</style>}
        <div className={classes.join(' ')} style={revealed ? style : hiddenStyle}>
          {children}
        </div>
        {!revealed && <ImageLoader key="image-loader" images={images} onLoad={handleImagesLoad} />}
        {!textRevealed && <FontLoader key="font-loader" families={fonts} onLoad={handleFontsLoad} />}
      </LoaderContext.Provider>
    );
  }

  if (loadingFonts || loadingImages || loadingMin) {
    // console.log('loading...');
    return (
      <div style={style}>
        <React.Fragment key="placeholder">{placeholder}</React.Fragment>
        <ImageLoader key="image-loader" images={images} onLoad={handleImagesLoad} />
        <FontLoader key="font-loader" families={fonts} onLoad={handleFontsLoad} />
      </div>
    );
  }

  return (
    <LoaderContext.Provider value={context}>
      {children}
    </LoaderContext.Provider>
  );
}

export default Loader;
