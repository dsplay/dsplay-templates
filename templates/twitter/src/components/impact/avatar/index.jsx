import { useState } from 'react';
import { box } from '../../../util/impact/layout';
import { initialsOf } from '../../../util/post';
import './style.sass';

/** The user's picture in a square with an ink border; the initials in paper on ink when there is no picture. */
function Avatar({ rect, user, border = 0.6 }) {
  const [failedPic, setFailedPic] = useState('');
  const pic = user && user.pic ? user.pic : '';
  const showPic = pic && failedPic !== pic;
  return (
    <div className={`avatar${showPic ? '' : ' initials'}`} style={{ ...box(rect), borderWidth: `${border}rem` }}>
      {showPic
        ? <img className="avatar-pic" alt="" src={pic} onError={() => setFailedPic(pic)} />
        : <span className="avatar-initials" style={{ fontSize: `${rect[2] * 0.42}rem` }}>{initialsOf(user && (user.name || user.username))}</span>}
    </div>
  );
}

export default Avatar;
