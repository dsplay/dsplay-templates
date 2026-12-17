import usePostMedia from '../../hooks/use-post-media';
import { useView } from '../../hooks/view-context';
import Avatar from '../avatar';
import { Slides, PERIOD } from '../media-well';
import './neo.sass';

/**
 * display_mode = image_only: the photo fills the screen (cover, no well) and the user sits in an opaque elevated chip of the
 * base color at the bottom left, 4 rem from the edges. The one deliberate exception to "everything on a smooth surface":
 * the chip is opaque (text 14.8:1) and the light shadow is dropped over a photo (the dark one is enough).
 */
function ImageOnlyPost({ post, user, duration }) {
  const { theme, settings } = useView();
  const { items, fail } = usePostMedia(post);
  const period = Math.max(2000, Math.min(PERIOD, Math.floor((duration || PERIOD) / Math.max(1, items.length))));
  const name = (user && user.name) || '';
  const username = user && user.username ? `@${String(user.username).replace(/^@/, '')}` : '';
  const pic = (user && user.pic) || '';
  const showUser = settings.showUser && Boolean(user) && Boolean(name || username);
  return (
    <div className="image-only-post">
      <div className="photo-fill" style={{ backgroundColor: theme.base }}>
        <Slides items={items} fit="cover" period={period} onFail={fail} />
      </div>
      {showUser && (
        <div
          className="user-chip"
          style={{
            backgroundColor: theme.base,
            boxShadow: '0.6rem 0.6rem 1.4rem rgba(0,0,0,0.45)',
            color: theme.text,
          }}
        >
          <Avatar src={pic} name={name} size={12} />
          <div className="chip-names">
            {name && <div className="chip-name">{name}</div>}
            {username && <div className="chip-handle" style={{ color: theme.accentText }}>{username}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageOnlyPost;
