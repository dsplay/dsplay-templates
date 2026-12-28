import { useTranslation } from 'react-i18next';
import { stageOf, typeOf } from '../../lib/layout';
import './style.sass';

const LETTERS = ['A', 'B', 'C', 'D'];
const at = (b) => ({
  left: b.x, top: b.y, width: b.w, height: b.h,
});
const spin = (value) => ({ WebkitTransform: value, transform: value });
const lasting = (ms) => ({ WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` });

/** A block of text centered in its box (a table cell: the 4.4 WebView has no reliable flex). */
function Cell({ className, box, size, children }) {
  return (
    <div className={`cell ${className}`} style={{ ...at(box), fontSize: size }}>
      <div className="cell__inner" style={{ width: box.w, height: box.h }}>{children}</div>
    </div>
  );
}

/**
 * One question on screen: theme, question, four options and the countdown; once `revealed`, the right option lights up, the others fade and the
 * explanation comes in (in a strip it takes the question's place). Looks are the style's sass.
 */
function Board({
  question, theme, revealed, thinkTime, width, height,
}) {
  const { t } = useTranslation();
  const stage = stageOf(width, height);
  const type = typeOf(stage, question);
  const big = Math.max(stage.width, stage.height) * 0.55;
  const orb = { width: big, height: big };
  const strip = stage.kind === 'strip';

  return (
    <div className={`board board--${stage.kind}${revealed ? ' board--revealed' : ''}`} style={{ width, height }}>
      <div
        className="board__stage"
        style={{
          width: stage.width, height: stage.height, ...(stage.rotated ? spin(`translate(${width}px, 0) rotate(90deg)`) : {}),
        }}
      >
        <div className="orb orb--a" style={orb} />
        <div className="orb orb--b" style={orb} />

        {stage.chip && (
          <Cell className="board__chip enter enter--0" box={stage.chip} size={stage.chip.h * 0.55}>
            {`${t('Quiz')}${theme ? ` · ${t(theme)}` : ''}`}
          </Cell>
        )}

        {!(strip && revealed) && (
          <Cell className="board__question enter enter--1" box={stage.q} size={type.question}>{question.question}</Cell>
        )}

        {question.options.map((text, i) => {
          const box = stage.options[i];
          const right = i === question.answer;
          const badge = type.showBadge;
          const inner = {
            left: badge ? type.padding * 2 + type.badge : type.padding, width: type.labelWidth, height: box.h - 4,
          };
          return (
            <div key={LETTERS[i]} className={`option enter enter--${i + 2}${right ? ' option--right' : ''}`} style={at(box)}>
              <div className="option__card" style={{ borderRadius: Math.min(box.h / 2, Math.min(stage.width, stage.height) * (strip ? 0.05 : 0.025)) }}>
                <div className="option__hit" />
                {badge && (
                  <div
                    className="option__badge"
                    style={{
                      left: type.padding, top: (box.h - 4 - type.badge) / 2, width: type.badge, height: type.badge, lineHeight: `${type.badge}px`, fontSize: type.badge * 0.55,
                    }}
                  >
                    {LETTERS[i]}
                  </div>
                )}
                <div className="option__label" style={{ left: inner.left, fontSize: type.option }}>
                  <div className="cell__inner" style={{ width: inner.width, height: inner.height }}>{text}</div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="board__bar" style={{ ...at(stage.bar), borderRadius: stage.bar.h }}>
          <div className="board__bar-fill" style={lasting(thinkTime)} />
        </div>

        {revealed && question.explanation && (
          <Cell className="board__explanation" box={stage.explanation} size={type.explanation}>{question.explanation}</Cell>
        )}
      </div>
    </div>
  );
}

export default Board;
