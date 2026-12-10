(() => {
  const videoId = 'eewVTSH56_4';
  const startSeconds = 32;
  const button = document.getElementById('wedding-music-toggle');
  const panel = document.getElementById('wedding-music-panel');
  const status = document.getElementById('wedding-music-status');
  let requested = false;
  let player;

  function showUnavailable() {
    status.textContent = 'The player couldn’t load. Open the song on YouTube.';
    status.hidden = false;
  }

  function loadPlayer() {
    requested = true;
    window.onYouTubeIframeAPIReady = () => {
      new YT.Player('wedding-music-player', {
        videoId,
        playerVars: {
          start: startSeconds,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady({ target }) {
            player = target;
            player.getIframe().title = 'Wedding music on YouTube';
            status.hidden = true;
            if (!panel.hidden) player.playVideo();
          },
          onStateChange({ target, data }) {
            if (data === YT.PlayerState.PLAYING && panel.hidden) {
              target.pauseVideo();
            } else if (data === YT.PlayerState.ENDED && !panel.hidden) {
              target.loadVideoById({ videoId, startSeconds });
            }
          },
          onError: showUnavailable,
          onAutoplayBlocked() {
            status.textContent = 'Tap Play in the video to start the music.';
            status.hidden = false;
          },
        },
      });
    };

    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    api.async = true;
    api.addEventListener('error', showUnavailable);
    document.head.append(api);
  }

  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    button.textContent = panel.hidden ? '♪ Play music' : 'Close music';

    if (panel.hidden) {
      player?.pauseVideo();
    } else if (player) {
      player.playVideo();
    } else if (!requested) {
      loadPlayer();
    }
  });
})();
