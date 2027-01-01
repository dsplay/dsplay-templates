import { at, Block } from './block';
import Mark from './mark';
import './style.sass';

const spin = (value) => ({ WebkitTransform: value, transform: value });
export const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });

/** The background, the drifting lights, the turned stage of a narrow column, the heading and the time bar. The picture (`behind`) is under the heading. */
function Frame({
  stage, heading, width, height, time, title, behind, children,
}) {
  const big = Math.max(width, height) * 0.55;
  const orb = { width: big, height: big };
  return (
    <div className={`board board--${stage.kind}${stage.full ? ' board--full' : ''}`} style={{ width, height }}>
      <div className="orb orb--a" style={orb} />
      <div className="orb orb--b" style={orb} />
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(0, ${height}px) rotate(-90deg)`) : {}),
        }}
      >
        {behind}
        {heading && <Mark style={at(heading.icon)} />}
        {heading && <Block className="title" box={heading.title} size={heading.size} enter={0}>{title}</Block>}
        {children}
        <div className="board__bar" style={at(stage.bar)}>
          <div className="board__bar-fill" style={lasting(time)} />
        </div>
      </div>
    </div>
  );
}

export default Frame;
