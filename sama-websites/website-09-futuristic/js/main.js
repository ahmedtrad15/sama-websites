// Website 09 - Futuristic Career & Salary Focused (CareerMed)

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

// Navbar scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}
document.querySelectorAll('#navLinks a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));

// Back to top
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// FAQ accordion
document.querySelectorAll('.faq-question, .faq-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('active');
    document.querySelectorAll('.faq-question, .faq-toggle').forEach(q => {
      q.classList.remove('active');
      if (q.nextElementSibling) q.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen && answer) {
      btn.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Counter animation
function animateCounter(el) {
  const target = parseFloat(el.dataset.target || el.textContent.replace(/[^\d.]/g, ''));
  const suffix = el.dataset.suffix || '';
  const duration = 2200;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  const isDecimal = target % 1 !== 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString('fr-FR')) + suffix;
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = 'true';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter-num, .stat-number, .roi-number').forEach(el => counterObserver.observe(el));

// Scroll animations
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

// Typed text effect (CSS-driven, JS fallback)
const typedEl = document.querySelector('.typed-text');
if (typedEl) {
  const texts = [
    'Secrétaire Médico-Administratif(ve)',
    'Professionnel(le) de la santé',
    'Expert(e) reconnu(e) par l\'État',
    'Candidat(e) recherché(e) en France'
  ];
  let ti = 0, ci = 0, deleting = false;
  function type() {
    const current = texts[ti];
    if (!deleting) {
      typedEl.textContent = current.substring(0, ci + 1);
      ci++;
      if (ci === current.length) { deleting = true; setTimeout(type, 2000); return; }
    } else {
      typedEl.textContent = current.substring(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; }
    }
    setTimeout(type, deleting ? 50 : 80);
  }
  type();
}

// Neon glow pulse on hero CTA
document.querySelectorAll('.hero-cta, .neon-btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.boxShadow = '0 0 30px rgba(34,197,94,0.6)');
  btn.addEventListener('mouseleave', () => btn.style.boxShadow = '');
});

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Envoi…';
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
