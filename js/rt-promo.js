    (() => {
      const splash = document.getElementById('promo-splash');
      const video = document.getElementById('promo-video');
      const skip = document.getElementById('promo-skip');
      if (!splash || !video) return;
      let closed = false;
      let usedFallback = false;
      const closeSplash = () => {
        if (closed) return;
        closed = true;
        try { video.pause(); } catch (_) {}
        splash.classList.add('is-closing');
        document.body.classList.remove('promo-locked');
        const finish = () => splash.remove();
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) finish(); else window.setTimeout(finish, 260);
      };
      const tryPlay = () => {
        const playAttempt = video.play();
        if (playAttempt && typeof playAttempt.catch === 'function') {
          playAttempt.catch(() => { /* user can press play in the controls */ });
        }
      };
      document.body.classList.add('promo-locked');
      skip?.addEventListener('click', closeSplash);
      video.addEventListener('ended', closeSplash);
      video.addEventListener('error', () => {
        const fallback = video.getAttribute('data-fallback');
        if (!usedFallback && fallback && video.getAttribute('src') !== fallback) {
          usedFallback = true;
          video.src = fallback;
          video.load();
          tryPlay();
          return;
        }
        closeSplash();
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeSplash();
      });
      // Start playback (autoplay is muted, so most browsers allow it).
      tryPlay();
    })();
