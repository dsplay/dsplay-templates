import { useEffect, useRef } from 'react';
import './style.sass';

const API_URL = 'https://www.youtube.com/iframe_api';

/** Loads the YouTube IFrame API once and resolves with `window.YT`. */
function loadYouTubeApi() {
  return new Promise((resolve, reject) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previous) previous();
      resolve(window.YT);
    };
    if (!document.querySelector(`script[src="${API_URL}"]`)) {
      const script = document.createElement('script');
      script.src = API_URL;
      // a script that cannot be fetched (no network) is an error, not a trailer that is still loading
      script.onerror = () => {
        script.remove();
        reject(new Error('YouTube API unavailable'));
      };
      document.head.appendChild(script);
    }
  });
}

/**
 * A YouTube video playing muted and filling its box, through the IFrame API. `onDuration(ms)` once the video's own length is known, `onTime(ms)` about every second while it plays,
 * `onState(name)` on every state change, `onEnded()` when it ends and `onError(code)` when it cannot play (removed, private, embedding off, no network).
 */
function Trailer({ videoId, onDuration, onTime, onState, onEnded, onError }) {
  const host = useRef(null);
  const callbacks = useRef({});
  useEffect(() => {
    callbacks.current = { onDuration, onTime, onState, onEnded, onError };
  });

  useEffect(() => {
    let player;
    let timer;
    let gone = false;
    const call = (name, ...args) => callbacks.current[name] && callbacks.current[name](...args);
    // the lower third covers the bottom of the picture, so a caption track would sit hidden behind it; and a trailer chosen for the country's language is already subtitled or dubbed:
    // the device's own caption setting must not add an auto-generated track on top
    const captionsOff = (target) => {
      try {
        target.unloadModule('captions');
        target.unloadModule('cc');
      } catch {
        // an older player without the module: nothing to turn off
      }
    };
    loadYouTubeApi().then((YT) => {
      if (gone || !host.current) return;
      const names = {
        [-1]: 'unstarted', 0: 'ended', 1: 'playing', 2: 'paused', 3: 'buffering', 5: 'cued',
      };
      player = new YT.Player(host.current, {
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, disablekb: 1, fs: 0,
        },
        events: {
          onReady: (event) => {
            event.target.mute();
            captionsOff(event.target);
            event.target.playVideo();
          },
          onStateChange: (event) => {
            call('onState', names[event.data] || String(event.data));
            if (event.data === 1) {
              captionsOff(event.target);
              const seconds = event.target.getDuration();
              if (seconds > 0) call('onDuration', seconds * 1000);
              if (!timer) timer = setInterval(() => call('onTime', event.target.getCurrentTime() * 1000), 1000);
            }
            if (event.data === 0) call('onEnded');
          },
          onError: (event) => call('onError', event.data),
        },
      });
    }).catch(() => call('onError', 'api'));
    return () => {
      gone = true;
      clearInterval(timer);
      if (player && player.destroy) player.destroy();
    };
  }, [videoId]);

  return <div className="trailer"><div ref={host} className="trailer-frame" /></div>;
}

export default Trailer;
