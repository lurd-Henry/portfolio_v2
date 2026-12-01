
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function closeMenu() {
  if (!menuButton || !nav) return;

  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';

  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 760) {
    closeMenu();
  }
});


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =========================================
   SCROLL REVEAL SYSTEM
========================================= */

const revealSelectors = [
  '.section-intro',
  '.project-card',
  '.about-grid > div',
  '.capability-grid article',
  '.cta-inner > div',
  '.cta-inner > a',
  '.projects-title-grid > div',
  '.approach-grid > div',
  '.case-title-grid > div',
  '.case-body > div',
  '.case-shot',
  '.next-inner > *'
];

let revealIndex = 0;

revealSelectors.forEach(selector => {
  document.querySelectorAll(selector).forEach(element => {

    if (!element.hasAttribute('data-reveal')) {

      const directions = ['up', 'left', 'right'];

      element.setAttribute(
        'data-reveal',
        directions[revealIndex % directions.length]
      );

      element.setAttribute(
        'data-reveal-delay',
        String((revealIndex % 4) + 1)
      );

      revealIndex++;
    }

  });
});


/* =========================================
   INTERSECTION OBSERVER
========================================= */

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

  document.querySelectorAll('[data-reveal]').forEach(element => {
    element.classList.add('is-visible');
  });

} else if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);

    });

  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -8% 0px'
  });

  document.querySelectorAll('[data-reveal]').forEach(element => {
    observer.observe(element);
  });

} else {

  document.querySelectorAll('[data-reveal]').forEach(element => {
    element.classList.add('is-visible');
  });

}


/* =========================================
   SUBTLE DESKTOP PROJECT CARD TILT
========================================= */

if (window.matchMedia('(pointer: fine)').matches) {

  document.querySelectorAll('.project-card[data-tilt]').forEach(card => {

    card.addEventListener('pointermove', event => {

      const rect = card.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(1000px) rotateX(${y * -1.5}deg) ` +
        `rotateY(${x * 1.5}deg) translateY(-5px)`;

    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });

  });

}
