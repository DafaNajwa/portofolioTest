// Mobile nav toggle
const menuToggle = document.querySelector('.menu-toggle');
const tabsNav = document.querySelector('nav.tabs');

if (menuToggle && tabsNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = tabsNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  tabsNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      tabsNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}