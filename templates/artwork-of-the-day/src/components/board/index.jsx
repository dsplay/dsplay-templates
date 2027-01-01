import { useTranslation } from 'react-i18next';
import {
  box, fitAll, fitFont, headingOf, linesOf, LINE_HEIGHT, stageOf,
} from '../../lib/layout';
import { PANEL } from '@style';
import useImageRatio from '../../lib/use-image-ratio';
import { at, Block } from './block';
import Frame from './frame';
import Picture from './picture';

const CHAR = 0.57;

/** The image of the day with its caption. */
function Board({
  day, mode, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height, mode);
  const ratio = useImageRatio(day.image);
  const picture = <Picture url={day.image} ratio={ratio} stage={stage} mode={mode} whole={true} />;
  const title = t('Artwork of the day');
  const credit = t('The Metropolitan Museum of Art · public domain');
  const details = [[day.artist, day.year].filter(Boolean).join(', '), day.medium].filter(Boolean);
  const frame = {
    stage, width, height, time, title,
  };
  const short = Math.min(stage.width, stage.height);

  if (stage.kind === 'strip') {
    const line = `${day.title} — ${[day.artist, day.year].filter(Boolean).join(', ')}`;
    const size = Math.max(9, Math.min(stage.height * 0.14, 20, stage.credit.w / (credit.length * 0.55)));
    return (
      <Frame {...frame} behind={picture}>
        <Block className="headline strong" box={stage.text} size={fitFont(line, stage.text.w, stage.text.h * 0.92, stage.height * 0.36, 0.6)} enter={2}>{line}</Block>
        <Block className="muted credit" box={stage.credit} size={size} enter={3}>{credit}</Block>
      </Frame>
    );
  }

  const heading = headingOf(stage, title);
  const { body, center } = heading;
  const alignment = center ? ' center' : '';
  const gap = short * 0.03;
  let nameBox;
  let nameSize;
  let detailBoxes;
  let detailSize;
  if (stage.side) {
    // the name and the details sit together, centred in the column
    nameSize = fitFont(day.title, body.w, body.h * 0.58, short * 0.075, CHAR);
    const nameH = linesOf(day.title, body.w, nameSize, CHAR) * nameSize * LINE_HEIGHT;
    detailSize = fitAll(details, body.w, body.h - nameH - gap, nameSize * 0.62, CHAR);
    const heights = details.map((text) => linesOf(text, body.w, detailSize, CHAR) * detailSize * LINE_HEIGHT);
    const total = nameH + gap + heights.reduce((sum, h) => sum + h, 0) + (details.length - 1) * detailSize * 0.35;
    const top = body.y + Math.max(0, (body.h - total) / 2);
    nameBox = box(body.x, top, body.w, nameH);
    detailBoxes = heights.map((h, i) => box(body.x, top + nameH + gap + heights.slice(0, i).reduce((sum, value) => sum + value + detailSize * 0.35, 0), body.w, h));
  } else {
    const nameH = body.h * 0.58;
    nameSize = fitFont(day.title, body.w, nameH, short * 0.068, CHAR);
    nameBox = box(body.x, body.y, body.w, nameH);
    detailSize = fitAll(details.slice(0, 1), body.w, body.h - nameH, nameSize * 0.62, CHAR);
    detailBoxes = [box(body.x, body.y + nameH, body.w, body.h - nameH)];
  }
  const creditSize = Math.min(heading.creditSize, body.w / (credit.length * 0.55));
  const scrim = stage.full && box(0, stage.text.y - short * 0.09, stage.width, stage.height - stage.text.y + short * 0.09);
  const panel = mode === 'side' && stage.side && PANEL && box(stage.text.x - short * 0.028, stage.text.y - short * 0.028, stage.text.w + short * 0.056, stage.text.h + short * 0.056);

  return (
    <Frame
      {...frame}
      heading={heading}
      behind={(
        <>
          {picture}
          {scrim && <div className="scrim" style={at(scrim)} />}
          {panel && <div className="panel enter enter--1" style={{ ...at(panel), borderRadius: short * 0.012 }} />}
        </>
      )}
    >
      <Block className={`headline strong${alignment}`} box={nameBox} size={nameSize} enter={2}>{day.title}</Block>
      {detailBoxes.map((area, i) => <Block key={details[i]} className={`muted${alignment}`} box={area} size={detailSize} enter={3}>{details[i]}</Block>)}
      <Block className={`muted credit${alignment}`} box={heading.credit} size={creditSize} enter={4}>{credit}</Block>
    </Frame>
  );
}

export default Board;
