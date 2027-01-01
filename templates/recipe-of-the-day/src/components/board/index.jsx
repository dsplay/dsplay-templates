import { useTranslation } from 'react-i18next';
import {
  bodyMaxOf, box, fitFont, stageOf,
} from '../../lib/layout';
import listOf from '../../lib/lists';
import { at, Block, Phase } from './block';
import Frame from './frame';

function List({ list, radius, enter }) {
  return (
    <>
      <div className={`panel enter enter--${enter}`} style={{ ...at(list.area), borderRadius: radius }} />
      <Block className="label" box={list.heading.area} size={list.heading.size} enter={enter}>{list.heading.text}</Block>
      {list.lines.map((line) => <Block key={line.text} className="line" box={line.area} size={list.size} enter={enter}>{line.text}</Block>)}
    </>
  );
}

/** One recipe: its name, what goes in it and how to make it. A narrow column shows one list and then the other; a strip says it in one line. */
function Board({
  day, time, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const { body, kind } = stage;
  const max = bodyMaxOf(stage);
  const short = Math.min(stage.width, stage.height);
  const minutes = day.minutes ? t('{{minutes}} min', { minutes: day.minutes }) : '';
  let servings = '';
  if (day.servings === 1) servings = t('1 serving');
  else if (day.servings > 1) servings = t('{{servings}} servings', { servings: day.servings });
  const frame = {
    stage, width, height, time, title: t('Recipe of the day'), chip: [minutes, servings].filter(Boolean).join(' · '),
  };

  if (kind === 'strip') {
    const line = [day.name, minutes, day.ingredients.join(', ')].filter(Boolean).join(' · ');
    return (
      <Frame {...frame}>
        <Block className="strong" box={body} size={fitFont(line, body.w, body.h, max)} enter={2}>{line}</Block>
      </Frame>
    );
  }

  const nameHeight = body.h * (kind === 'column' ? 0.16 : 0.15);
  const name = box(body.x, body.y, body.w, nameHeight);
  const rest = box(body.x, body.y + nameHeight + body.h * 0.03, body.w, body.h - nameHeight - body.h * 0.03);
  const ingredients = day.ingredients.map((item) => `• ${item}`);
  const steps = day.steps.map((item, i) => `${i + 1}. ${item}`);
  const list = (area, heading, items, size) => listOf(area, heading, items, size, short);
  const radius = short * 0.025;
  let lists;

  if (kind === 'land' || kind === 'wide') {
    const gap = rest.w * 0.025;
    const left = rest.w * 0.41;
    lists = (
      <>
        <List list={list(box(rest.x, rest.y, left, rest.h), t('Ingredients'), ingredients, max * 0.6)} radius={radius} enter={3} />
        <List list={list(box(rest.x + left + gap, rest.y, rest.w - left - gap, rest.h), t('Method'), steps, max * 0.6)} radius={radius} enter={4} />
      </>
    );
  } else if (kind === 'tall') {
    const gap = rest.h * 0.025;
    const top = rest.h * 0.48;
    lists = (
      <>
        <List list={list(box(rest.x, rest.y, rest.w, top), t('Ingredients'), ingredients, max * 0.6)} radius={radius} enter={3} />
        <List list={list(box(rest.x, rest.y + top + gap, rest.w, rest.h - top - gap), t('Method'), steps, max * 0.6)} radius={radius} enter={4} />
      </>
    );
  } else {
    lists = (
      <>
        <Phase until={time / 2}>
          <List list={list(rest, t('Ingredients'), ingredients, max)} radius={radius} enter={3} />
        </Phase>
        <Phase from={time / 2}>
          <List list={list(rest, t('Method'), steps, max)} radius={radius} enter={3} />
        </Phase>
      </>
    );
  }

  return (
    <Frame {...frame}>
      <Block className="headline strong name" box={name} size={fitFont(day.name, name.w, name.h, max * 1.15, 0.58)} enter={2}>{day.name}</Block>
      {lists}
    </Frame>
  );
}

export default Board;
