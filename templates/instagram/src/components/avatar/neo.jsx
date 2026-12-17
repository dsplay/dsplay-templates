import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import { reliefShadow } from '../../util/theme';
import { initials } from '../../util/post';
import './neo.sass';

/** Round avatar, elevated 1: the photo has an 0.8 rem border of the base color; initials in the accent when it is missing. */
function Avatar({ src, name, size, flat }) {
  const { theme } = useView();
  const [failed, setFailed] = useState('');
  const showPhoto = src && failed !== src;
  const style = {
    width: `${size}rem`,
    height: `${size}rem`,
    backgroundColor: theme.base,
    boxShadow: flat ? 'none' : reliefShadow(theme, 'elevated1'),
    border: flat ? `0.15rem solid ${theme.muted}` : 'none',
  };
  const photo = flat ? size - 0.3 : size - 1.6;
  return (
    <div className="avatar" style={style}>
      {showPhoto ? (
        <img alt="" src={src} onError={() => setFailed(src)} style={{ width: `${photo}rem`, height: `${photo}rem` }} />
      ) : (
        <span className="initials" style={{ color: theme.accentText, fontSize: `${size * 0.36}rem` }}>{initials(name)}</span>
      )}
    </div>
  );
}

export default Avatar;
