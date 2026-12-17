import { useState } from 'react';
import { useView } from '../../../hooks/view-context';
import { reliefShadow } from '../../../util/neo/theme';
import { box } from '../../../util/neo/layout';
import { initialsOf } from '../../../util/post';
import './style.sass';

/** The user's picture in an elevated circle (0.8 rem border of the base); the initials when there is no picture. */
function Avatar({ rect, user }) {
  const { theme } = useView();
  const [failedPic, setFailedPic] = useState('');
  const pic = user && user.pic ? user.pic : '';

  const style = {
    ...box(rect),
    backgroundColor: theme.base,
    boxShadow: reliefShadow(theme, 'elevated1'),
  };
  const showPic = pic && failedPic !== pic;
  return (
    <div className="avatar" style={style}>
      {showPic
        ? <img className="avatar-pic" alt="" src={pic} onError={() => setFailedPic(pic)} />
        : <span className="avatar-initials" style={{ color: theme.accentText, fontSize: `${rect[2] * 0.36}rem` }}>{initialsOf(user && (user.name || user.username))}</span>}
    </div>
  );
}

export default Avatar;
