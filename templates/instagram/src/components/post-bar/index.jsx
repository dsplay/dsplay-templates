import { useView } from '../../hooks/view-context';
import { BarH as NeoBarH, BarV as NeoBarV } from './neo';
import { BarH as ImpactBarH, BarV as ImpactBarV } from './impact';



export function BarH(props) {
  const { style } = useView();
  return style === 'impact' ? <ImpactBarH {...props} /> : <NeoBarH {...props} />;
}

export function BarV(props) {
  const { style } = useView();
  return style === 'impact' ? <ImpactBarV {...props} /> : <NeoBarV {...props} />;
}
