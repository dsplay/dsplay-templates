import { useView } from '../../hooks/view-context';
import Neo from './neo';
import Impact from './impact';

function LogoTile(props) {
  const { style } = useView();
  return style === 'impact' ? <Impact {...props} /> : <Neo {...props} />;
}

export default LogoTile;
