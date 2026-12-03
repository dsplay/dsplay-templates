import { useState } from 'react';
import { box } from '../../layout';

/** Up to two initials of a name. */
export function initialsOf(name) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return '';
  }
  const letters = words.length === 1 ? [words[0].charAt(0)] : [words[0].charAt(0), words[words.length - 1].charAt(0)];
  return letters.join('').toUpperCase();
}

/**
 * The user's picture: a SQUARE with an ink border (0.6 rem; 0.3 in the V bar); without a photo, ink square with the initials in paper.
 * `rect` [x, y, d, d] rem, or a number `d` (V bar: flows in the column).
 */
function Avatar({ rect, user, border = 0.6 }) {
  const pic = user && user.pic ? String(user.pic) : '';
  const [failedPic, setFailedPic] = useState('');
  const d = typeof rect === 'number' ? rect : rect[2];
  const style = typeof rect === 'number' ? { width: `${rect}rem`, height: `${rect}rem` } : box(rect);
  const showPic = pic && failedPic !== pic;
  return (
    <div className="avatar" style={{ ...style, borderWidth: `${border}rem` }}>
      {showPic ? (
        <img className="avatar-pic" alt="" src={pic} onError={() => setFailedPic(pic)} />
      ) : (
        <span className="avatar-initials" style={{ fontSize: `${d * 0.4}rem` }}>{initialsOf(user && user.name)}</span>
      )}
    </div>
  );
}

export default Avatar;
