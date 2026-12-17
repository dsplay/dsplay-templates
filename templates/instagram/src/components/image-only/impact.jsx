import usePostMedia from '../../hooks/use-post-media';
import { useView } from '../../hooks/view-context';
import { INK, PAPER } from '../../util/plate';
import { SHADOW } from '../../util/layout-impact';
import Avatar from '../avatar';
import { Slides, PERIOD } from '../media-well';
import './impact.sass';

/**
 * display_mode = image_only: the photo fills the screen (cover) inside a 1.0 rem ink frame on the whole perimeter (the "impact
 * frame": no plate shows), and the user sits in a white block (border 0.6, medium hard shadow) at the bottom left, 4 rem from
 * the edges counting the shadow. The frame has no shadow.
 */
function ImageOnlyPost({ post, user, duration }) {
  const { settings } = useView();
  const { items, fail } = usePostMedia(post);
  const period = Math.max(2000, Math.min(PERIOD, Math.floor((duration || PERIOD) / Math.max(1, items.length))));
  const name = (user && user.name) || '';
  const username = user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  const pic = (user && user.pic) || '';
  const showUser = settings.showUser && Boolean(user) && Boolean(name || username);
  return (
    <div className="image-only-post">
      <div className="photo-fill" style={{ backgroundColor: PAPER }}>
        <Slides items={items} fit="cover" period={period} onFail={fail} />
      </div>
      <div className="frame" style={{ borderColor: INK }} />
      {showUser && (
        <div className="user-block" style={{ border: `0.6rem solid ${INK}`, backgroundColor: PAPER, boxShadow: SHADOW.medium }}>
          <Avatar src={pic} name={name} size={12} />
          <div className="block-names">
            {name && <div className="block-name">{name}</div>}
            {username && <div className="block-handle">{username}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageOnlyPost;
