import { useState } from 'react';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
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
 * The user's round picture: raised (relief), the photo with a 0.8 rem border of the base; without a photo, initials in the accent.
 * `flat` (V bar): no relief, a hairline border. `rect` is [x, y, d, d] in rem; flat: only `d`.
 */
function Avatar({ rect, user, flat = false }) {
  const { theme } = useView();
  const pic = user && user.pic ? String(user.pic) : '';
  const [failedPic, setFailedPic] = useState('');
  const failed = failedPic === pic;
  const d = flat ? rect : rect[2];
  const showPic = pic && !failed;
  const style = flat
    ? {
      width: `${d}rem`, height: `${d}rem`, border: `0.15rem solid ${theme.muted}`, backgroundColor: theme.base,
    }
    : { ...box(rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'elevated1') };
  return (
    <div className={`avatar${flat ? ' flat' : ''}`} style={style}>
      {showPic ? (
        <img className="avatar-pic" alt="" src={pic} onError={() => setFailedPic(pic)} />
      ) : (
        <span className="avatar-initials" style={{ color: theme.accentText, fontSize: `${d * 0.36}rem` }}>
          {initialsOf(user && user.name)}
        </span>
      )}
    </div>
  );
}

export default Avatar;
