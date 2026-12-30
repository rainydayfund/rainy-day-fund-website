const reelLinks = document.querySelectorAll('[data-reel]');
const reelDialog = document.querySelector('#performance');
const reelPlayer = document.querySelector('#reel-player');
const reelTitle = document.querySelector('#performance-title');
let activeReel;
let loadTimer;
let loadAttempt = 0;

const reelStatus = document.createElement('p');
reelStatus.className = 'reel-status';
reelStatus.setAttribute('role', 'status');
reelStatus.hidden = true;

const reelRetry = document.createElement('button');
reelRetry.className = 'reel-retry';
reelRetry.type = 'button';
reelRetry.textContent = 'Try again';
reelRetry.hidden = true;

reelPlayer.after(reelStatus, reelRetry);

function clearReelLoading() {
  window.clearTimeout(loadTimer);
  loadTimer = undefined;
}

function showReelMessage(message, showRetry) {
  reelStatus.textContent = message;
  reelStatus.hidden = false;
  reelRetry.hidden = !showRetry;
}

function loadReel(link) {
  clearReelLoading();
  reelPlayer.setAttribute('aria-busy', 'true');
  reelStatus.hidden = false;
  reelStatus.textContent = 'Loading clip…';
  reelRetry.hidden = true;

  const frame = document.createElement('iframe');
  frame.title = link.dataset.title + ' on Instagram';
  frame.src = 'https://www.instagram.com/reel/' + encodeURIComponent(link.dataset.reel) + '/embed/?attempt=' + loadAttempt;
  frame.allow = 'encrypted-media; fullscreen';
  frame.allowFullscreen = true;
  frame.addEventListener('load', () => {
    if (!reelPlayer.contains(frame)) return;
    clearReelLoading();
    reelPlayer.setAttribute('aria-busy', 'false');
    reelStatus.hidden = true;
    reelRetry.hidden = true;
  }, { once: true });
  frame.addEventListener('error', () => {
    if (!reelPlayer.contains(frame)) return;
    clearReelLoading();
    reelPlayer.setAttribute('aria-busy', 'false');
    showReelMessage('This clip could not load. Try again.', true);
  }, { once: true });

  reelPlayer.replaceChildren(frame);
  loadTimer = window.setTimeout(() => {
    if (!reelPlayer.contains(frame)) return;
    reelPlayer.setAttribute('aria-busy', 'false');
    showReelMessage('The clip is taking a moment to load.', true);
  }, 8000);
}

if (typeof reelDialog.showModal === 'function') {
  reelLinks.forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activeReel = link;
      reelTitle.textContent = link.dataset.title;
      loadAttempt = 0;
      loadReel(link);
      reelDialog.showModal();
    });
  });

  reelRetry.addEventListener('click', () => {
    if (!activeReel) return;
    loadAttempt += 1;
    loadReel(activeReel);
  });

  reelDialog.addEventListener('close', () => {
    clearReelLoading();
    reelPlayer.replaceChildren();
    reelPlayer.setAttribute('aria-busy', 'false');
    reelStatus.hidden = true;
    reelRetry.hidden = true;
    activeReel?.focus({ preventScroll: true });
    activeReel = undefined;
  });
}
