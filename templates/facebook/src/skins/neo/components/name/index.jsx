import { FittedText } from '@dsplay/react-template-utils';
import { useView } from '../../../../hooks/view-context';
import { box } from '../../layout';

/**
 * Name (700) and @username (400, accent): stacked, or `inline` (wide) on one line. Plain text, ellipsis at the end.
 * `rect` is the box in rem; `sizes` = { name, nameLines, user }.
 */
function Name({
  rect, user, sizes, inline = false,
}) {
  const { theme } = useView();
  const name = String((user && user.name) || '').trim();
  const handle = String((user && (user.username || user.screen_name)) || '').trim().replace(/^@/, '');
  if (!name && !handle) {
    return null;
  }
  const nameStyle = { fontSize: `${sizes.name}rem`, color: theme.text };
  const handleStyle = { fontSize: `${sizes.user}rem`, color: theme.accentText };
  return (
    <div className={`name-block${inline ? ' inline' : ''}`} style={box(rect)}>
      {name && <div className="user-name" style={nameStyle}>
          <FittedText text={name} max={1} min={0.6} lines={inline ? 1 : sizes.nameLines} />
        </div>}
      {handle && <div className="user-handle" style={handleStyle}>{`@${handle}`}</div>}
    </div>
  );
}

export default Name;
