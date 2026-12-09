import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import {
  render, cleanup, screen, act,
} from '@testing-library/react';
import App from '.';
import i18n from '../../i18n';

const media = vi.hoisted(() => ({ value: null }));
const player = vi.hoisted(() => ({ props: null }));

vi.mock('@dsplay/react-template-utils', async (importOriginal) => {
  const original = await importOriginal();
  return {
    ...original,
    Loader: ({ children }) => children,
    QrCode: () => <div data-testid="qr" />,
    useScreenInfo: () => ({ screenFormat: 'landscape', w: 1920, h: 1080 }),
    useConfig: () => ({ locale: 'pt_br' }),
    useMedia: () => media.value,
  };
});

// the real component loads YouTube's script: the test drives its callbacks instead
vi.mock('../trailer', () => ({
  default: (props) => {
    player.props = props;
    return <div data-testid="trailer">{props.videoId}</div>;
  },
}));

const complete = vi.fn();

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  complete.mockReset();
  delete window.DSPLAY;
});

const trailer = (n) => ({ provider: 'youtube', id: `video${String(n).padStart(6, '0')}` });
const films = [
  { id: '1', title: 'Filme A', rating: '12 anos', durationMin: 120, genres: ['Ação'], ticketUrl: 'https://example.com/a', trailer: trailer(1) },
  { id: '2', title: 'Filme B', ticketUrl: 'https://example.com/b' },
  { id: '3', title: 'Filme C', ticketUrl: 'https://example.com/c', trailer: trailer(3) },
];

const setup = async (extra = {}) => {
  window.DSPLAY = { complete };
  media.value = { duration: 180000, iteration: 0, result: { city: { name: 'São Paulo' }, films }, ...extra };
  await i18n.changeLanguage('pt');
  return render(<App />);
};

describe('App', () => {
  it('plays the trailer of the first film that has one, with its name, rating, length and a QR code', async () => {
    await setup();
    expect(screen.getByTestId('trailer').textContent).toBe(trailer(1).id);
    expect(screen.getByText('Filme A')).toBeTruthy();
    expect(screen.getByText('12 anos')).toBeTruthy();
    expect(screen.getByText('120 min')).toBeTruthy();
    expect(screen.getByText('Trailer · São Paulo')).toBeTruthy();
    expect(screen.getAllByTestId('qr')).toHaveLength(1);
    expect(complete).not.toHaveBeenCalled();
  });

  it('takes the next film with a trailer on the next play', async () => {
    await setup({ iteration: 1 });
    expect(screen.getByTestId('trailer').textContent).toBe(trailer(3).id);
    expect(screen.getByText('Filme C')).toBeTruthy();
  });

  it('ends the media when the video ends', async () => {
    await setup();
    act(() => player.props.onEnded());
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it('shows the poster page and ends the media after a while when the trailer cannot play', async () => {
    vi.useFakeTimers();
    await setup();
    act(() => player.props.onError(150));
    expect(screen.queryByTestId('trailer')).toBeNull();
    expect(screen.getByText('Filme A')).toBeTruthy();
    expect(screen.getByText('Em cartaz')).toBeTruthy();
    await act(async () => { vi.advanceTimersByTime(14000); });
    expect(complete).not.toHaveBeenCalled();
    await act(async () => { vi.advanceTimersByTime(1500); });
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it('says "Em breve" on the poster page of a coming film, even when other films are playing', async () => {
    vi.useFakeTimers();
    await setup({ result: { city: { name: 'São Paulo' }, films: [{ id: '9', title: 'Filme Breve', comingSoon: true, premiere: '2026-12-17', ticketUrl: 'https://example.com/s', trailer: trailer(9) }, films[0]] } });
    act(() => player.props.onError(150));
    expect(screen.getByText('Filme Breve')).toBeTruthy();
    expect(screen.getByText('Em breve')).toBeTruthy();
    expect(screen.queryByText('Em cartaz')).toBeNull();
  });

  it('waits for a trailer that is still loading, however long, and gives up only on an error or when offline', async () => {
    vi.useFakeTimers();
    await setup();
    await act(async () => { vi.advanceTimersByTime(120000); });
    expect(screen.getByTestId('trailer')).toBeTruthy();
    act(() => player.props.onError(150));
    expect(screen.queryByTestId('trailer')).toBeNull();
    cleanup();
    await setup();
    act(() => { window.dispatchEvent(new Event('offline')); });
    expect(screen.queryByTestId('trailer')).toBeNull();
    cleanup();
    await setup();
    act(() => player.props.onState('playing'));
    await act(async () => { vi.advanceTimersByTime(60000); });
    expect(screen.getByTestId('trailer')).toBeTruthy();
    expect(complete).not.toHaveBeenCalled();
  });

  it('shows the poster page of the film when the source lists no trailer at all', async () => {
    vi.useFakeTimers();
    await setup({ result: { city: { name: 'Lisboa' }, films: [{ id: '2', title: 'Filme B', ticketUrl: 'https://example.com/b' }] } });
    expect(screen.queryByTestId('trailer')).toBeNull();
    expect(screen.getByText('Filme B')).toBeTruthy();
    await act(async () => { vi.advanceTimersByTime(15500); });
    expect(complete).toHaveBeenCalledTimes(1);
  });

  it('says there is no film when the answer has none, and ends the media', async () => {
    vi.useFakeTimers();
    await setup({ result: { city: { name: 'Campinas' }, films: [] } });
    expect(screen.getByText('Nenhum filme em cartaz')).toBeTruthy();
    await act(async () => { vi.advanceTimersByTime(15500); });
    expect(complete).toHaveBeenCalledTimes(1);
  });
});
