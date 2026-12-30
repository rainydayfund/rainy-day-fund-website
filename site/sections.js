const siteHeader = document.querySelector('.site-header');
const sectionLinks = [...siteHeader.querySelectorAll('nav a[data-section]')];
const linkedSections = sectionLinks.map((link) => document.getElementById(link.dataset.section));
let scheduled = false;
let headerHeight = siteHeader.offsetHeight;
let currentSection = -1;

function updateCurrentSection() {
  scheduled = false;
  const marker = headerHeight + 72;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const index = atBottom
    ? linkedSections.length - 1
    : linkedSections.findLastIndex((section) => section.getBoundingClientRect().top <= marker);

  if (index === currentSection) return;

  sectionLinks[currentSection]?.removeAttribute('aria-current');
  sectionLinks[index]?.setAttribute('aria-current', 'location');
  currentSection = index;
}

function scheduleSectionUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateCurrentSection);
}

function syncHeaderHeight() {
  headerHeight = siteHeader.offsetHeight;
  document.documentElement.style.setProperty('--header-height', headerHeight + 'px');
  scheduleSectionUpdate();
}

window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('resize', syncHeaderHeight, { passive: true });
syncHeaderHeight();

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('has-entered');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.14 });

  document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element));
}
