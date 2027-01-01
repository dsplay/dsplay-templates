import { useState } from 'react';
import { useConfig, useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import useNow from '../../lib/use-now';
import useWindowSize from '../../lib/use-window-size';
import { subsolarPoint } from '../../lib/sun';
import {
  barMs, cityClock, clockOffset, lngOf, readCities, useTwelveHours as twelveHours,
} from '../../lib/model';
import { LOCAL_CITY } from '../../lib/cities';

/** The world map with the night on it and the media's cities, all computed on the screen: no network. */
function Main() {
  const media = useMedia();
  const { locale, timestamp } = useConfig();
  const { w, h } = useWindowSize();
  const [offset] = useState(() => clockOffset(timestamp));
  const now = useNow() + offset;

  const twelve = twelveHours(media.hour_format, locale);
  const clocks = readCities(media).map((city) => cityClock(city, now, twelve));
  return (
    <Board clocks={clocks} sun={subsolarPoint(now)} today={cityClock(LOCAL_CITY, now, twelve)} lng={lngOf(locale)} time={barMs(media.duration)} width={w} height={h} />
  );
}

export default Main;
