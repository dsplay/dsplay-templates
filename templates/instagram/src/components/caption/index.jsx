import { useView } from '../../hooks/view-context';
import Neo, { Tokens as NeoTokens } from './neo';
import Impact, { Tokens as ImpactTokens } from './impact';

function Caption(props) {
  const { style } = useView();
  return style === 'impact' ? <Impact {...props} /> : <Neo {...props} />;
}

export function Tokens(props) {
  const { style } = useView();
  return style === 'impact' ? <ImpactTokens {...props} /> : <NeoTokens {...props} />;
}

export default Caption;
