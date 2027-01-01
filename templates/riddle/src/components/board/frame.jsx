import { at, Block } from './block';
import { headingOf } from '../../lib/layout';
import Mark from './mark';
import './style.sass';

const spin = (value) => ({ WebkitTransform: value, transform: value });
export const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });

/** The background, the drifting lights, the turned stage of a narrow column, the icon and the time bar. */
function Frame({
  stage, width, height, time, title, chip, children,
}) {
  const heading = headingOf(stage, title, chip);
  const big = Math.max(width, height) * 0.55;
  const orb = { width: big, height: big };
  return (
    <div className={`board board--${stage.kind}`} style={{ width, height }}>
      <div className="orb orb--a" style={orb} />
      <div className="orb orb--b" style={orb} />
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(0, ${height}px) rotate(-90deg)`) : {}),
        }}
      >
        <Mark style={at(stage.icon)} />
        <Block className="title" box={stage.title} size={heading.title} enter={0}>{title}</Block>
        {stage.chip && chip && <Block className="chip" box={stage.chip} size={heading.chip} enter={1}>{chip}</Block>}
        {children}
        <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
          <div className="board__bar-fill" style={lasting(time)} />
        </div>
      </div>
    </div>
  );
}

export default Frame;
