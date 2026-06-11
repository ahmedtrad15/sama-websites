// Website 02 - Healthcare & Medical Focus

const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  backToTop.classList.toggle('visible', window.scrollY > 400);
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(l => l.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Skill bars animation
const skillBars = document.querySelectorAll('.skill-bar');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const w = e.target.dataset.width;
      e.target.style.setProperty('--w', w + '%');
      e.target.classList.add('animated');
    }
  });
}, { threshold: 0.5 });
skillBars.forEach(b => skillObserver.observe(b));

// FAQ
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const ans = btn.nextElementSibling;
    const open = btn.classList.contains('active');
    document.querySelectorAll('.faq-q').forEach(q => { q.classList.remove('active'); q.nextElementSibling.style.maxHeight = null; });
    if (!open) { btn.classList.add('active'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
  });
});

// Scroll fade
const io = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && x.target.classList.add('visible')), { threshold: 0.1 });
document.querySelectorAll('.obj-card, .activity-item, .public-card, .eval-card, .debouche-item, .tarif-box, .feat').forEach(el => { el.classList.add('fade-in'); io.observe(el); });

// Form
document.getElementById('contactForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Envoi…';
  btn.disabled = true;
  try {
    const r = await fetch(e.target.action, { method: 'POST', body: new FormData(e.target) });
    if (r.ok) { e.target.style.display = 'none'; document.getElementById('formSuccess').style.display = 'block'; }
  } catch { btn.textContent = 'Erreur — réessayez'; btn.disabled = false; }
});
