import { useTranslation } from 'react-i18next';
import {
  bodyMaxOf, box, fitFont, stageOf,
} from '../../lib/layout';
import { revealMs } from '../../lib/model';
import { at, Block, Phase } from './block';
import Frame, { lasting } from './frame';

/** The question with a countdown under it, and then the answer in its place. A strip has one line for both. */
function Board({
  riddle, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const { body, kind } = stage;
  const max = bodyMaxOf(stage);
  const reveal = revealMs(time);
  const frame = {
    stage, width, height, time, title: t('Riddle'), chip: t('Logic challenge'),
  };

  if (kind === 'strip') {
    return (
      <Frame {...frame}>
        <Phase until={reveal}>
          <Block className="headline strong question" box={body} size={fitFont(riddle.question, body.w, body.h, max)} enter={2}>{riddle.question}</Block>
        </Phase>
        <Phase from={reveal}>
          <Block className="headline strong accent answer" box={body} size={fitFont(riddle.answer, body.w, body.h, max)}>{riddle.answer}</Block>
        </Phase>
      </Frame>
    );
  }

  const split = kind === 'column' || kind === 'tall' ? 0.52 : 0.6;
  const q = box(body.x, body.y, body.w, body.h * (split - 0.02));
  const a = box(body.x, body.y + body.h * (split + 0.02), body.w, body.h * (1 - split - 0.02));
  const pad = Math.min(a.w * 0.05, a.h * 0.12);
  const inner = box(a.x + pad, a.y + pad, a.w - pad * 2, a.h - pad * 2);
  const label = box(inner.x, inner.y, inner.w, inner.h * 0.2);
  const rest = box(inner.x, inner.y + inner.h * 0.24, inner.w, inner.h * 0.76);
  const wait = t('Think about it… the answer is coming');
  const waitBox = box(rest.x, rest.y, rest.w, rest.h * 0.7);
  const answer = t('Answer');
  const short = Math.min(stage.width, stage.height);

  return (
    <Frame {...frame}>
      <Block className="headline strong question" box={q} size={fitFont(riddle.question, q.w, q.h, max * 1.1, 0.63)} enter={2}>{riddle.question}</Block>
      <div className="panel enter enter--3" style={{ ...at(a), borderRadius: short * 0.025 }} />
      <Phase until={reveal}>
        <div className="countdown" style={{ ...at(box(inner.x, inner.y + inner.h * 0.1, inner.w, Math.max(6, short * 0.016))), borderRadius: short, ...lasting(reveal) }} />
        <Block className="muted center" box={waitBox} size={fitFont(wait, waitBox.w, waitBox.h, max * 0.7)} enter={3}>{wait}</Block>
      </Phase>
      <Phase from={reveal}>
        <Block className="label center" box={label} size={Math.min(label.h * 0.75, label.w / 8)}>{answer}</Block>
        <Block className="strong center answer" box={rest} size={fitFont(riddle.answer, rest.w, rest.h, max * 0.85)}>{riddle.answer}</Block>
      </Phase>
    </Frame>
  );
}

export default Board;
