import '@testing-library/jest-dom/vitest';
import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, cleanup } from '@testing-library/react';
import App from '.';
import {
  layoutOf, shadeOf, sizesOf, surveyOf,
} from '../../lib/survey';

const state = vi.hoisted(() => ({ media: {} }));
vi.mock('@dsplay/react-template-utils', () => ({
  useMedia: () => state.media,
  useConfig: () => ({ locale: 'fr_fr' }),
  QrCode: ({ options }) => <i data-qr={options.text} />,
}));

const LOGO = 'data:image/png;base64,AAAA';
const answer = {
  url: 'https://content.dsplay.tv/survey/1.2.abc', title: 'How was it?', text: 'One minute', lang: 'en', open: true,
  colors: { background: '#D62839', text: '#FFFFFF', accent: '#FFBE28' }, logo: LOGO, photo: '',
};

function show(media) {
  state.media = media;
  return render(<App />).container;
}

afterEach(cleanup);

describe('satisfaction survey', () => {
  it('draws the screen\'s own link, the texts and the company look from the gateway answer', () => {
    const c = show({ result: answer });
    expect(c.querySelector('[data-qr]').getAttribute('data-qr')).toBe(answer.url);
    expect(c.querySelector('.title')).toHaveTextContent('How was it?');
    expect(c.querySelector('.scan')).toHaveStyle({ color: '#FFBE28' });
    expect(c.querySelector('.logo')).toHaveAttribute('src', LOGO);
    expect(c.querySelector('.faces')).toBeNull();
  });

  it('draws the same from the media fields an older player gets, in its language', () => {
    const c = show({ surveyUrl: 'https://content.dsplay.tv/survey/1.0.x', surveyTitle: 'Como foi?', surveyLang: 'pt' });
    expect(c.querySelector('[data-qr]').getAttribute('data-qr')).toMatch(/1\.0\.x$/);
    expect(c.querySelector('.scan')).toHaveTextContent('Aponte a câmera do celular');
    expect(c.querySelector('.faces')).not.toBeNull();
  });

  it('says a closed survey is closed and shows no code', () => {
    const c = show({ result: { ...answer, open: false } });
    expect(c.querySelector('[data-qr]')).toBeNull();
    expect(c.querySelector('.title')).toHaveTextContent('This survey is closed');
  });

  it('ignores colours and pictures that are not what they claim', () => {
    const survey = surveyOf({ surveyBackground: 'red;x', surveyLogo: 'javascript:1', surveyPhoto: 'https://x.test/a.png' });
    expect(survey).toMatchObject({ background: '#1D4ED8', logo: '', photo: '' });
  });

  it('chooses a layout by the shape of the region, and a gradient away from the text', () => {
    expect([[1920, 1080], [1080, 1920], [1920, 56], [81, 1920], [1920, 480]].map(([w, h]) => layoutOf(w, h)))
      .toEqual(['wide', 'tall', 'bar', 'column', 'wide']);
    expect(sizesOf('bar', 1920, 56).qr).toBe(50);
    expect(shadeOf('#808080', '#FFFFFF')).toBe('rgb(83, 83, 83)');
    expect(shadeOf('#808080', '#111111')).toBe('rgb(172, 172, 172)');
  });
});
