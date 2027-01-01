import { useState } from 'react';
import { useConfig, useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import useNow from '../../lib/use-now';
import useWindowSize from '../../lib/use-window-size';
import {
  barMs, clockOffset, isOn, progressAt,
} from '../../lib/model';

/** How far along the year is, by the screen's own calendar: computed here, no network. */
function Main() {
  const media = useMedia();
  const { timestamp } = useConfig();
  const { w, h } = useWindowSize();
  const [offset] = useState(() => clockOffset(timestamp));
  const now = useNow() + offset;

  const show = { month: isOn(media.show_month), quarter: isOn(media.show_quarter), week: isOn(media.show_week) };
  return <Board progress={progressAt(now)} show={show} time={barMs(media.duration)} width={w} height={h} />;
}

export default Main;
