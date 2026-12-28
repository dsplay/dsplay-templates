import { useMemo } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import '@style';
import Board from '../board';
import Empty from '../empty';
import useReveal from '../../lib/use-reveal';
import useWindowSize from '../../lib/use-window-size';
import { pickQuestion, readQuestions, thinkMs } from '../../lib/model';
import THEMES from '../../lib/themes';

/**
 * Picks the question of this play from the answer (`media.result`): `questions[iteration % n]`. It stays unanswered for `thinkMs`, then the answer is
 * revealed until the media ends. An answer with no usable question shows one centered message.
 */
function Main() {
  const { result, iteration, duration } = useMedia();
  const questions = useMemo(() => readQuestions(result), [result]);
  const question = pickQuestion(questions, iteration);
  const time = thinkMs(duration);
  const revealed = useReveal(time, question);
  const { w, h } = useWindowSize();

  if (!question) return <Empty />;
  return <Board question={question} theme={THEMES[result.theme]} revealed={revealed} thinkTime={time} width={w} height={h} />;
}

export default Main;
