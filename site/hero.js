const heroVideo = document.querySelector('#hero-performance');
const hero = heroVideo.closest('.hero');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let heroInView = false;
let heroRequested = false;

function canPlayHero() {
  return heroInView && !document.hidden && !reducedMotion.matches;
}

function requestHeroSource() {
  if (heroRequested) return;

  const narrowScreen = window.matchMedia('(max-width: 45rem)').matches;
  heroVideo.src = narrowScreen ? heroVideo.dataset.mobileSrc : heroVideo.dataset.src;
  heroRequested = true;
}

function syncHeroMotion() {
  if (!canPlayHero()) {
    heroVideo.pause();
    heroVideo.classList.remove('is-visible');
    return;
  }

  requestHeroSource();

  // The hero still remains visible when autoplay is blocked.
  heroVideo.play().catch(() => heroVideo.classList.remove('is-visible'));
}

heroVideo.addEventListener('playing', () => {
  heroVideo.classList.toggle('is-visible', canPlayHero());
});

heroVideo.addEventListener('error', () => {
  heroVideo.classList.remove('is-visible');
});

if ('IntersectionObserver' in window) {
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    heroInView = entry.isIntersecting;
    syncHeroMotion();
  }, { threshold: 0.08 });

  visibilityObserver.observe(hero);
} else {
  heroInView = true;
  syncHeroMotion();
}
document.addEventListener('visibilitychange', syncHeroMotion);
reducedMotion.addEventListener('change', syncHeroMotion);
