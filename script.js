const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const revealElements = document.querySelectorAll('.fade-in');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open');
  siteNav.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'メニューを開く');
  });
});

if (prefersReducedMotion) {
  revealElements.forEach((element) => element.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.style.transitionDelay = `${element.dataset.revealDelay || 0}ms`;
    revealObserver.observe(element);
  });
}

const skillCards = document.querySelectorAll('.skill-card');

const contactVisuals = document.querySelectorAll('.contact-visual');

if (prefersReducedMotion) {
  contactVisuals.forEach((visual) => visual.classList.add('is-drawn'));
} else if (contactVisuals.length) {
  const contactVisualObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-drawn');
        contactVisualObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  contactVisuals.forEach((visual) => contactVisualObserver.observe(visual));
}

if (!prefersReducedMotion && skillCards.length) {
  const skillOnceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in-view');
        skillOnceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  skillCards.forEach((card) => skillOnceObserver.observe(card));
}
