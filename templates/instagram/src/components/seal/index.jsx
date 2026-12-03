import { useView } from '../../hooks/view-context';
import Neo from './neo';
import Impact from './impact';

function Seal(props) {
  const { style } = useView();
  return style === 'impact' ? <Impact {...props} /> : <Neo {...props} />;
}

export default Seal;
