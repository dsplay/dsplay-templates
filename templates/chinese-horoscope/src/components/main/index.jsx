import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMedia } from '@dsplay/react-template-utils';
import Style, { PER_SCREEN } from '@style';
import Empty from '@horoscope/components/empty';
import { pickSigns, screenIndexOf, screensOf } from '@horoscope/lib/model';
import { readAnimals } from '../../lib/model';
import { readingOf } from '../../lib/view';

/**
 * Picks what this play shows from the answer (`media.result`) and hands it to the style: the animal `iteration % 12`, or the pair `iteration % 6` for
 * the styles that draw two animals a screen. An answer with no usable animal shows one centered message.
 */
function Main() {
  const { result, iteration } = useMedia();
  const { t } = useTranslation();
  // the player's own date, read once: the screen does not change at midnight while it is playing
  const [today] = useState(() => new Date());
  const all = useMemo(() => readAnimals(result, today), [result, today]);
  const animals = pickSigns(all, iteration, PER_SCREEN);

  if (animals.length === 0) return <Empty />;
  return (
    <Style
      // other animals are another screen: it is mounted again, so the entrance plays again
      key={animals.map((animal) => animal.id).join('-')}
      animals={animals}
      reading={readingOf(result, today, t)}
      screen={screenIndexOf(all.length, iteration, PER_SCREEN)}
      screens={screensOf(all.length, PER_SCREEN)}
    />
  );
}

export default Main;
