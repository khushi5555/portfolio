const menuToggle = document.getElementById('menuToggle');
const header = document.querySelector('.site-header');
const nav = document.getElementById('navbar');
const revealSections = document.querySelectorAll('[data-reveal]');

menuToggle.addEventListener('click', () => {
  const parent = menuToggle.closest('.header-inner');
  parent.classList.toggle('open');
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealSections.forEach((section) => observer.observe(section));

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.style.boxShadow = '0 14px 28px rgba(0, 0, 0, 0.35)';
  } else {
    header.style.boxShadow = 'none';
  }
});

const links = document.querySelectorAll('a[href^="#"]');
links.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#' || targetId === '#top') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth < 900) {
        const headerInner = document.querySelector('.header-inner');
        headerInner.classList.remove('open');
      }
    }
  });
});
