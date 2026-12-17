import { useView } from '../../hooks/view-context';
import Neo, { Slides as NeoSlides } from './neo';
import Impact, { Slides as ImpactSlides } from './impact';

function MediaWell(props) {
  const { style } = useView();
  return style === 'impact' ? <Impact {...props} /> : <Neo {...props} />;
}

export function Slides(props) {
  const { style } = useView();
  return style === 'impact' ? <ImpactSlides {...props} /> : <NeoSlides {...props} />;
}

export { PERIOD, MAX_PHOTOS } from './neo';

export default MediaWell;
