// =====================
// Travel Buddirs SL JS
// =====================

// Mobile nav
const burger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('is-active', open);
    burger.setAttribute('aria-expanded', String(open));
  });
}

// Intersection Observer for reveal animations
const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      if (entry.target.classList.contains('reveal-fade')) {
        entry.target.classList.add('fade-only');
      }
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => io.observe(el));

// Parallax hero (subtle)
const hero = document.querySelector('.parallax');
if (hero) {
  const bg = hero.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
    const offset = (progress * 20);
    bg.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

// Modal video player
const modal = document.getElementById('modal');
const iframe = document.getElementById('player');
document.querySelectorAll('.play').forEach(btn => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.video;
    iframe.src = src;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

document.querySelectorAll('.modal-close, .modal .backdrop').forEach(el => {
  el.addEventListener('click', () => {
    iframe.src = '';
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Fake subscribe (demo)
const form = document.getElementById('subscribe');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = new FormData(form).get('email');
    alert(`Thanks for subscribing, ${email}! 🎉`);
    form.reset();
  });
}
