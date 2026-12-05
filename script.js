document.documentElement.classList.add('js');

const header = document.getElementById('site-header');
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

function updateHeader() { header.classList.toggle('scrolled', window.scrollY > 12); }
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const revealItems = document.querySelectorAll('.reveal');
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach((el) => observer.observe(el));
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const form = document.getElementById('quote-form');
const formError = document.getElementById('form-error');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  const area = (data.get('area') || '').toString().trim();
  if (!name || !area) {
    formError.hidden = false;
    (name ? form.area : form.name).focus();
    return;
  }
  formError.hidden = true;
  const details = (data.get('message') || '').toString().trim();
  const text = [
    `Hi Jerome, I'd like a free quote.`,
    `Name: ${name}`,
    `Suburb: ${area}`,
    `Service: ${data.get('service')}`,
    details ? `Details: ${details}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/27813128926?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

const lightbox = document.getElementById('lightbox');
if (lightbox) {
const lbImg = lightbox.querySelector('img');
const items = [...document.querySelectorAll('.g-item')];
let current = 0;
function showPhoto(i) {
  current = (i + items.length) % items.length;
  const img = items[current].querySelector('img');
  lbImg.src = items[current].dataset.full;
  lbImg.alt = img.alt;
}
items.forEach((item, i) => item.addEventListener('click', () => { showPhoto(i); lightbox.showModal(); }));
lightbox.querySelector('.lb-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lb-prev').addEventListener('click', () => showPhoto(current - 1));
lightbox.querySelector('.lb-next').addEventListener('click', () => showPhoto(current + 1));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
  if (e.key === 'ArrowRight') showPhoto(current + 1);
});
}
