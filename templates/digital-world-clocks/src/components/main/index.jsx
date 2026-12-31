import { useState } from 'react';
import { useConfig, useMedia, useTemplateVal } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import useNow from '../../lib/use-now';
import useWindowSize from '../../lib/use-window-size';
import usableImage from '../../lib/usable-image';
import {
  barMs, cityClock, clockOffset, lngOf, readCities, useTwelveHours as twelveHours,
} from '../../lib/model';

/** The media's cities, each at its own time, computed on the screen: no network, and daylight saving comes from the browser. */
function Main() {
  const media = useMedia();
  const { locale, timestamp } = useConfig();
  const brand = usableImage(useTemplateVal('brand'));
  const { w, h } = useWindowSize();
  const [offset] = useState(() => clockOffset(timestamp));
  const now = useNow() + offset;

  const twelve = twelveHours(media.hour_format, locale);
  const clocks = readCities(media).map((city) => cityClock(city, now, twelve));
  return (
    <Board clocks={clocks} twelve={twelve} lng={lngOf(locale)} logo={brand || usableImage(media.logo_url)} time={barMs(media.duration)} width={w} height={h} />
  );
}

export default Main;
