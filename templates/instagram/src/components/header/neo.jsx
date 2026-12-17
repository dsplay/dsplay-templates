import { useView } from '../../hooks/view-context';
import { textEm } from '../../util/fit';
import { box } from '../../util/layout-neo';
import Avatar from '../avatar';
import './neo.sass';

/** Avatar + name + @user. `inline` puts the name and the @user on one line (wide); `children` go at the end (wide chips, glyph). */
function Header({
  rect, user, sizes, inline, room, children,
}) {
  const { theme } = useView();
  const name = (user && user.name) || '';
  const username = user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  // inline (wide): the @user only shows when the name and it fit side by side in `room` rem (the name never gives way to it)
  const showHandle = Boolean(username) && !(inline && room && textEm(name, true) * sizes.name + 2 + textEm(username, false) * sizes.handle > room);
  const pic = (user && user.pic) || '';
  return (
    <div className="header" style={rect ? box(rect) : undefined}>
      <Avatar src={pic} name={name} size={sizes.avatar} />
      <div className={`names${inline ? ' inline' : ''}`}>
        {name && (
          <div className="name" style={{ color: theme.text, fontSize: `${sizes.name}rem` }}>{name}</div>
        )}
        {showHandle && (
          <div className="handle" style={{ color: theme.accentText, fontSize: `${sizes.handle}rem` }}>{username}</div>
        )}
      </div>
      {children}
    </div>
  );
}

export default Header;
