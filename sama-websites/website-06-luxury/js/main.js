// Website 06 - Luxury Bordeaux & Rose Gold

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
});

// Mobile menu — uses id="navToggle"
const hamburger = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}
document.querySelectorAll('#navLinks a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

// Back to top
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('active');
    document.querySelectorAll('.faq-question').forEach(q => {
      q.classList.remove('active');
      q.setAttribute('aria-expanded', 'false');
      if (q.nextElementSibling) q.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen && answer) {
      btn.classList.add('active');
      btn.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Scroll animations — animate-fade and animate-slide-right
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-fade, .animate-slide-right').forEach(el => observer.observe(el));

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;
    try {
      const res = await fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm) });
      if (res.ok) {
        contactForm.style.display = 'none';
        const success = document.getElementById('formSuccess');
        if (success) success.style.display = 'block';
      } else {
        btn.textContent = original;
        btn.disabled = false;
      }
    } catch {
      btn.textContent = original;
      btn.disabled = false;
    }
  });
}
