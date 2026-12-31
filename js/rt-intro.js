// Simulated intro player. No API calls, no live browser actions.
// Based on the pasted prototype logic (backed up in backup-2026-12-30-pasted/).
function setupIntro() {
  const dialog = document.querySelector('#introDialog');
  const openButton = document.querySelector('#playIntro');
  const closeButton = document.querySelector('#closeIntro');
  const playButton = document.querySelector('#introPlay');
  const pauseButton = document.querySelector('#introPause');
  const replayButton = document.querySelector('#introReplay');
  const slider = document.querySelector('#introProgress');
  const timeLabel = document.querySelector('#introTime');
  const liveText = document.querySelector('#introLive');
  const heading = document.querySelector('#introHeading');
  if (!dialog || !openButton || !closeButton || !playButton || !pauseButton || !replayButton || !slider || !timeLabel || !liveText || !heading) return;

  const duration = 10000;
  const phases = ['The task', 'Browser research', 'Data collection', 'Organized results'];
  const phaseCaptions = [
    'A clear task is the starting point.',
    'A simulated browser flow explores fictional sources.',
    'Useful details are gathered into one place.',
    'A fictional sample brief is ready to review.'
  ];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let startButton = null;
  let frame = 0;
  let elapsed = 0;
  let lastFrame = 0;
  let playing = false;
  let lastPhase = -1;

  function clock(seconds) {
    const whole = Math.floor(seconds);
    return '00:' + String(whole).padStart(2, '0');
  }
  function render() {
    const fraction = Math.max(0, Math.min(1, elapsed / duration));
    const phase = Math.min(3, Math.floor(fraction * 4));
    slider.value = String(Math.round(fraction * 1000) / 100);
    slider.style.setProperty('--progress', (fraction * 100) + '%');
    slider.setAttribute('aria-valuetext', clock(elapsed / 1000) + ' of 00:10');
    timeLabel.textContent = clock(elapsed / 1000) + ' / 00:10';
    document.querySelectorAll('[data-intro-stage]').forEach((item, index) => {
      item.classList.toggle('is-active', index === phase);
      item.classList.toggle('is-complete', index < phase);
    });
    const caption = document.querySelector('#introCaption');
    if (caption) caption.textContent = phaseCaptions[phase];
    const visual = document.querySelector('#introVisual');
    if (visual) visual.classList.toggle('reduced-motion', reducedMotion.matches);
    if (phase !== lastPhase) {
      liveText.textContent = (reducedMotion.matches ? 'Reduced motion. ' : '') + phases[phase] + ' — ' + phaseCaptions[phase];
      lastPhase = phase;
    }
    if (fraction >= 1) {
      playing = false;
      cancelAnimationFrame(frame);
      playButton.disabled = true;
      pauseButton.disabled = true;
      liveText.textContent = 'Intro complete. Use Replay to watch again.';
    } else {
      playButton.disabled = playing;
      pauseButton.disabled = !playing;
    }
  }
  function tick(timestamp) {
    if (!playing) return;
    if (!lastFrame) lastFrame = timestamp;
    elapsed = Math.min(duration, elapsed + timestamp - lastFrame);
    lastFrame = timestamp;
    render();
    if (playing) frame = requestAnimationFrame(tick);
  }
  function play() {
    if (elapsed >= duration) elapsed = 0;
    if (playing) return;
    playing = true;
    lastFrame = 0;
    liveText.textContent = reducedMotion.matches ? 'Playing with reduced motion; scene movement is minimized.' : 'Intro is playing.';
    render();
    frame = requestAnimationFrame(tick);
  }
  function pause() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(frame);
    liveText.textContent = 'Intro paused at ' + clock(elapsed / 1000) + '.';
    render();
  }
  function replay() {
    playing = false;
    cancelAnimationFrame(frame);
    elapsed = 0;
    lastFrame = 0;
    lastPhase = -1;
    liveText.textContent = 'Intro reset. Press Play to start.';
    render();
  }
  function focusableItems() {
    return [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
      .filter(item => !item.hidden && item.getClientRects().length > 0);
  }
  function close() {
    if (dialog.hidden) return;
    pause();
    dialog.hidden = true;
    document.body.classList.remove('intro-open');
    if (startButton && startButton.isConnected) startButton.focus();
  }
  function open() {
    startButton = document.activeElement;
    replay();
    dialog.hidden = false;
    document.body.classList.add('intro-open');
    heading.focus();
    play();
  }
  openButton.addEventListener('click', open);
  closeButton.addEventListener('click', close);
  playButton.addEventListener('click', play);
  pauseButton.addEventListener('click', pause);
  replayButton.addEventListener('click', replay);
  slider.addEventListener('input', () => {
    pause();
    elapsed = Number(slider.value) / 100 * duration;
    lastPhase = -1;
    render();
    liveText.textContent = 'Paused at ' + clock(elapsed / 1000) + ' of 00:10.';
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
  document.addEventListener('keydown', event => {
    if (dialog.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    const items = focusableItems();
    if (!items.length) { event.preventDefault(); heading.focus(); return; }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === heading)) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', () => render());
  render();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupIntro, { once: true });
else setupIntro();
