import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import { compact } from '../../util/post';
import { textEm } from '../../util/fit';
import { CommentIcon, HeartIcon } from '../icons';
import './neo.sass';

const CHIP_PADDING = 2.4;
const ICON = 4.4;
const ICON_GAP = 1.4;
const CHIP_GAP = 2.4;

/** Chips that fit in `room` rem: the comments chip drops before the likes chip (spec instagram-neo, section 5). */
export function pickChips(items, room, numberSize) {
  const widthOf = (item) => CHIP_PADDING * 2 + ICON + ICON_GAP + textEm(item.label, true) * numberSize;
  const kept = [...items];
  while (kept.length > 1 && kept.reduce((sum, item) => sum + widthOf(item) + CHIP_GAP, -CHIP_GAP) > room) {
    kept.pop();
  }
  return kept;
}

/** The metric chips (likes, comments), elevated 1. Absent numbers make no chip (never a zero). */
function Chips({ post, room, size = 4.0, column }) {
  const { t, i18n } = useTranslation();
  const { theme } = useView();
  const lng = (i18n.language || 'en').split('-')[0];
  const items = [];
  [['likes', 'Likes', HeartIcon], ['comments', 'Comments', CommentIcon]].forEach(([key, label, Icon]) => {
    const text = post[key] === undefined || post[key] === null ? '' : compact(post[key], lng);
    if (text) {
      items.push({ key, label: text, title: t(label), Icon });
    }
  });
  const shown = column ? items : pickChips(items, room || 1000, size);
  if (!shown.length) {
    return null;
  }
  return (
    <div className={`chips${column ? ' column' : ''}`}>
      {shown.map(({
        key, label, title, Icon,
      }) => (
        <div
          key={key}
          className="chip"
          title={title}
          style={column
            ? { color: theme.text, fontSize: `${size}rem` }
            : {
              backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'elevated1'), color: theme.text, fontSize: `${size}rem`,
            }}
        >
          <Icon color={theme.accentText} />
          <span className="number">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default Chips;
