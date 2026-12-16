import React from 'react';
import {
  describe, it, expect, afterEach, beforeEach, vi,
} from 'vitest';
import {
  render, cleanup, act, fireEvent,
} from '@testing-library/react';
import Loader from './loader';

// jsdom has no `document.fonts`: this one settles when the test says so
let settleFonts;
beforeEach(() => {
  vi.useFakeTimers();
  const fontsLoaded = new Promise((resolve) => { settleFonts = resolve; });
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { load: vi.fn(() => fontsLoaded), ready: Promise.resolve() },
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  delete document.fonts;
});

const flush = (ms = 0) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });

function setup({
  fonts = ['Slow Font'], images = ['a.png', 'b.png'], revealTimeout, layoutTimeout,
} = {}) {
  const view = render(
    <Loader reveal fonts={fonts} images={images} revealTimeout={revealTimeout} layoutTimeout={layoutTimeout}>
      <p>Menu</p>
    </Loader>,
  );
  const wrapper = () => view.container.querySelector('.dsplay-reveal');
  const hideStyle = () => view.container.querySelector('style');
  const loadImages = () => view.container.querySelectorAll('img').forEach((img) => fireEvent.load(img));
  return {
    wrapper, hideStyle, loadImages, ...view,
  };
}

describe('Loader reveal', () => {
  it('keeps the template hidden while the images load', async () => {
    const { wrapper } = setup();
    await flush();
    expect(wrapper().style.visibility).toBe('hidden');
    expect(wrapper().className).toBe('dsplay-reveal');
  });

  it('shows the layout once the images are in, with the text still hidden until the fonts are', async () => {
    const { wrapper, hideStyle, loadImages } = setup();
    await flush();
    loadImages();
    await flush();
    expect(wrapper().style.visibility).not.toBe('hidden');
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready');
    expect(hideStyle().textContent).toContain('.dsplay-reveal:not(.dsplay-text-ready)');
  });

  it('shows the text when the fonts have loaded', async () => {
    const { wrapper, hideStyle, loadImages } = setup();
    await flush();
    loadImages();
    settleFonts();
    await flush();
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready dsplay-text-ready');
    expect(hideStyle()).toBeNull();
  });

  it('shows the layout after layoutTimeout when an image never settles', async () => {
    const { wrapper } = setup({ layoutTimeout: 1500 });
    await flush(1499);
    expect(wrapper().className).toBe('dsplay-reveal');
    await flush(1);
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready');
  });

  it('shows the text after revealTimeout when a font never settles', async () => {
    const { wrapper, loadImages } = setup({ revealTimeout: 4000 });
    await flush();
    loadImages();
    await flush(3999);
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready');
    await flush(1);
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready dsplay-text-ready');
  });

  it('is ready at once when it has neither fonts nor images', async () => {
    const { wrapper, hideStyle } = setup({ fonts: [], images: [] });
    await flush();
    expect(wrapper().className).toBe('dsplay-reveal dsplay-ready dsplay-text-ready');
    expect(hideStyle()).toBeNull();
  });
});
