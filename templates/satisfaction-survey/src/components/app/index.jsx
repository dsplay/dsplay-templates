import { useLayoutEffect, useRef, useState } from 'react';
import { QrCode, useConfig, useMedia } from '@dsplay/react-template-utils';
import {
  layoutOf, shadeOf, sizesOf, surveyOf, wordsOf,
} from '../../lib/survey';
import './style.sass';

const MOUTHS = ['M7 17q5-4 10 0', 'M7 15h10', 'M7 13q5 6 10 0'];

function Faces() {
  return (
    <div className="faces" aria-hidden="true">
      {MOUTHS.map((mouth, i) => (
        <span className={`face face-${i}`} key={mouth}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M8 9h.01M16 9h.01" />
            <path d={mouth} />
          </svg>
        </span>
      ))}
    </div>
  );
}

function Code({ url, size }) {
  const quiet = Math.round(size * 0.07);
  return (
    <div className="card" style={{ width: size, height: size, borderRadius: Math.round(size * 0.08) }}>
      <QrCode
        className="code"
        options={{
          text: url,
          width: size - quiet * 2,
          height: size - quiet * 2,
          quietZone: quiet,
          quietZoneColor: '#ffffff',
          colorDark: '#0b0f1a',
          colorLight: '#ffffff',
          correctLevel: 0, // M: larger modules than the default, for the small regions
        }}
      />
    </div>
  );
}

// The text starts at the size of its layout and shrinks until nothing overflows.
function useFit(ref, start) {
  useLayoutEffect(() => {
    const node = ref.current;
    let size = start;
    node.style.fontSize = `${size}px`;
    // The title is checked too: text that runs out of its own box hides under the code without making the region overflow.
    const title = node.querySelector('.title');
    const over = (el) => el.scrollWidth > el.clientWidth + 1;
    while (size > 6 && (node.scrollHeight > node.clientHeight + 1 || over(node) || over(title))) {
      size = Math.floor(size * 0.92);
      node.style.fontSize = `${size}px`;
    }
  });
}

function App() {
  const media = useMedia() || {};
  const config = useConfig() || {};
  const [{ width, height }] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  const box = useRef(null);
  const survey = surveyOf(media);
  const words = wordsOf(survey.lang || config.locale);
  const layout = layoutOf(width, height);
  const sizes = sizesOf(layout, width, height);
  useFit(box, sizes.font);

  const asks = survey.open && survey.url !== '';
  const title = survey.open ? survey.title : words.closed;
  const brand = survey.logo !== ''
    ? <img className="logo" alt="" src={survey.logo} style={{ maxWidth: sizes.logo[0], maxHeight: sizes.logo[1] }} />
    : <Faces />;

  return (
    <div
      className={`app ${layout}`}
      style={{ color: survey.ink, background: `linear-gradient(135deg, ${survey.background}, ${shadeOf(survey.background, survey.ink)})` }}
    >
      {survey.photo !== '' && (
        <div className="photo" style={{ backgroundImage: `url(${survey.photo})` }}>
          <div className="veil" style={{ backgroundColor: survey.background }} />
        </div>
      )}
      <div className="glow" />
      <div className="content" ref={box}>
        <div className="info">
          {(layout !== 'bar' || survey.logo !== '') && <div className="brand">{brand}</div>}
          <div className="words">
            <h1 className="title">{title}</h1>
            {survey.open && survey.text !== '' && <p className="subtitle">{survey.text}</p>}
            {asks && <p className="scan" style={{ color: survey.accent }}>{words.scan}</p>}
          </div>
        </div>
        {asks && <Code url={survey.url} size={sizes.qr} />}
      </div>
    </div>
  );
}

export default App;
