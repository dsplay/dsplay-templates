import { useTranslation } from 'react-i18next';
import { INK } from '../../util/plate';
import { compact } from '../../util/post';
import { textEm } from '../../util/fit';
import { CommentIcon, HeartIcon } from '../icons';
import './impact.sass';

const ICON = 4.4;
const ICON_GAP = 1.4;
const ITEM_GAP = 4;

/** Metrics that fit in `room` rem: the comments drop before the likes (spec instagram-impact, section 5). */
export function pickMetrics(items, room, numberSize) {
  const widthOf = (item) => ICON + ICON_GAP + textEm(item.label, true) * numberSize * 0.9;
  const kept = [...items];
  while (kept.length > 1 && kept.reduce((sum, item) => sum + widthOf(item) + ITEM_GAP, -ITEM_GAP) > room) {
    kept.pop();
  }
  return kept;
}

/** Likes and comments: ink icon + Oswald number, no box. Absent numbers show nothing (never a zero). `color` overrides the ink (on the plate). */
function Chips({
  post, room, size = 4.0, column, color = INK,
}) {
  const { t, i18n } = useTranslation();
  const lng = (i18n.language || 'en').split('-')[0];
  const items = [];
  [['likes', 'Likes', HeartIcon], ['comments', 'Comments', CommentIcon]].forEach(([key, label, Icon]) => {
    const text = post[key] === undefined || post[key] === null ? '' : compact(post[key], lng);
    if (text) {
      items.push({ key, label: text, title: t(label), Icon });
    }
  });
  const shown = column ? items : pickMetrics(items, room || 1000, size);
  if (!shown.length) {
    return null;
  }
  return (
    <div className={`chips${column ? ' column' : ''}`}>
      {shown.map(({
        key, label, title, Icon,
      }) => (
        <div key={key} className="chip" title={title} style={{ color, fontSize: `${size}rem` }}>
          <Icon color={color} />
          <span className="number">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default Chips;
