import { textEm } from '../../util/fit';
import { INK } from '../../util/plate';
import Avatar from '../avatar';
import './impact.sass';

/**
 * Avatar + name (Oswald caps) + @user. `lines` = how many lines the name may take; `inline` puts the name and the @user
 * on one line (wide). `children` go at the end (the network tile, the wide metrics).
 */
function Header({
  user, sizes, lines = 1, inline, room, children,
}) {
  const name = (user && user.name) || '';
  const username = user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  // inline (wide): the @user only shows when the name and it fit side by side in `room` rem (the name never gives way to it)
  const showHandle = Boolean(username) && !(inline && room && textEm(name.toUpperCase(), true) * sizes.name * 0.8 + 2 + textEm(username, false) * sizes.handle > room);
  const pic = (user && user.pic) || '';
  return (
    <div className="header">
      <Avatar src={pic} name={name} size={sizes.avatar} />
      <div className={`names${inline ? ' inline' : ''}`}>
        {name && (
          <div className="name" style={{ color: INK, fontSize: `${sizes.name}rem`, WebkitLineClamp: lines }}>{name}</div>
        )}
        {showHandle && (
          <div className="handle" style={{ color: INK, fontSize: `${sizes.handle}rem` }}>{username}</div>
        )}
      </div>
      {children}
    </div>
  );
}

export default Header;
