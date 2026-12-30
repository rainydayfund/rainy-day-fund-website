import PhotoSwipeLightbox from './vendor/photoswipe/photoswipe-lightbox.esm.min.js';

let galleryTrigger;

const lightbox = new PhotoSwipeLightbox({
  gallery: '.press-page main, .show-artwork',
  children: 'a[data-photo]',
  pswpModule: () => import('./vendor/photoswipe/photoswipe.esm.min.js'),
  showHideAnimationType: 'fade',
  showAnimationDuration: 0,
  hideAnimationDuration: 180,
  returnFocus: false,
  bgOpacity: 0.96,
  padding: { top: 54, bottom: 60, left: 12, right: 12 },
  preload: [0, 1],
  errorMsg: 'The image could not load.',
});

lightbox.addFilter('clickedIndex', (index, event) => {
  if (index >= 0) galleryTrigger = event.target.closest('a[data-photo]');
  return index;
});

lightbox.on('uiRegister', () => {
  lightbox.pswp.element.setAttribute('aria-label', 'Photo viewer');
  lightbox.pswp.ui.registerElement({
    name: 'photo-caption',
    appendTo: 'root',
    onInit(element, gallery) {
      element.setAttribute('aria-live', 'polite');
      gallery.on('change', () => {
        element.textContent = gallery.currSlide?.data.element?.dataset.photo ?? '';
      });
    },
  });
});

lightbox.on('destroy', () => {
  galleryTrigger?.focus({ preventScroll: true });
  galleryTrigger = undefined;
});

lightbox.init();
document.querySelectorAll('a[data-photo]').forEach((link) => {
  link.setAttribute('aria-haspopup', 'dialog');
});

function setupPhotoRotation() {
  const viewport = document.querySelector('#band-photos');
  const strip = viewport?.querySelector('.photo-strip');
  const toggle = document.querySelector('.photo-rotation-toggle');
  if (!strip?.animate || !toggle || !('IntersectionObserver' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let interval;
  let animation;

  function updateVisiblePhotos() {
    const count = Number(getComputedStyle(strip).getPropertyValue('--photo-count'));
    const rotating = !reducedMotion.matches && strip.children.length > count;
    viewport.classList.toggle('is-rotating', rotating);
    toggle.hidden = !rotating;
    Array.from(strip.children).forEach((photo, index) => {
      photo.toggleAttribute('inert', rotating && index >= count);
    });
  }

  async function advance() {
    if (paused || toggle.hidden || document.hidden || lightbox.pswp || animation) return;
    if (viewport.matches(':focus-within')) return;

    const [first, second] = strip.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    animation = strip.animate(
      [{ transform: 'translateX(0)' }, { transform: `translateX(-${step}px)` }],
      { duration: 550, easing: 'ease-in-out', fill: 'forwards' },
    );
    try {
      await animation.finished;
      // Reset the track to the same visible position while moving the outgoing photo to the end.
      strip.append(first);
      updateVisiblePhotos();
    } catch (error) {
      if (error.name !== 'AbortError') throw error;
    } finally {
      animation.cancel();
      animation = undefined;
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    clearInterval(interval);
    if (entry.isIntersecting) interval = setInterval(advance, 3200);
  });
  observer.observe(viewport);

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? 'Resume photos' : 'Pause photos';
    if (paused) animation?.cancel();
  });
  viewport.addEventListener('dragstart', (event) => event.preventDefault());
  viewport.addEventListener('focusin', () => animation?.cancel());

  function updateLayout() {
    animation?.cancel();
    updateVisiblePhotos();
  }

  reducedMotion.addEventListener('change', updateLayout);
  window.addEventListener('resize', updateLayout);
  updateVisiblePhotos();
}

setupPhotoRotation();
