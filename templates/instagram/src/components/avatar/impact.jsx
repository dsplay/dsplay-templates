import { useState } from 'react';
import { PAPER, INK } from '../../util/plate';
import { initials } from '../../util/post';
import './impact.sass';

/** Square avatar with an ink border; the initials in paper on an ink square when the photo is missing or fails. */
function Avatar({ src, name, size, border = 0.6 }) {
  const [failed, setFailed] = useState('');
  const showPhoto = src && failed !== src;
  const inner = size - border * 2;
  return (
    <div className="avatar" style={{ width: `${size}rem`, height: `${size}rem`, border: `${border}rem solid ${INK}`, backgroundColor: showPhoto ? PAPER : INK }}>
      {showPhoto ? (
        <img alt="" src={src} onError={() => setFailed(src)} style={{ width: `${inner}rem`, height: `${inner}rem` }} />
      ) : (
        <span className="initials" style={{ color: PAPER, fontSize: `${size * 0.4}rem` }}>{initials(name)}</span>
      )}
    </div>
  );
}

export default Avatar;
