import { useTranslation } from 'react-i18next';
import { useView } from '../../../../hooks/view-context';
import { reliefShadow } from '../../theme';
import Icon from '../../../../components/icons';

/** No posts: the notched seal (flat glyph) and "No posts at the moment", never a blank screen. */
function Empty({ enter }) {
  const { t } = useTranslation();
  const { theme, stage } = useView();
  const bar = stage.set === 'h' || stage.set === 'v';
  const d = bar ? 0 : Math.min(20, stage.h * 0.28);
  const cls = enter ? 'fade-in d1' : '';
  return (
    <div className={`empty ${stage.set}`}>
      {!bar && (
        <div
          className={`empty-seal ${cls}`}
          style={{
            width: `${d}rem`, height: `${d}rem`, backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'inset'),
          }}
        >
          <Icon name="facebook" color={theme.accentText} size={d * 0.45} />
        </div>
      )}
      <div
        className={`empty-text ${cls}`}
        style={{ color: theme.text, fontSize: `${bar ? (stage.set === 'h' ? 3.4 : 3) : 6}rem` }}
      >
        {t('No posts at the moment')}
      </div>
    </div>
  );
}

export default Empty;
