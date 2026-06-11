// Website 03 - Minimalist
const nb = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nb.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});
document.getElementById('hamburger').addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('.nav-menu a').forEach(l => l.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));
document.getElementById('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('.fmq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const a = btn.nextElementSibling, open = btn.classList.contains('active');
    document.querySelectorAll('.fmq-q').forEach(q => { q.classList.remove('active'); q.nextElementSibling.style.maxHeight = null; });
    if (!open) { btn.classList.add('active'); a.style.maxHeight = a.scrollHeight + 'px'; }
  });
});
const io = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && x.target.classList.add('visible')), { threshold: 0.1 });
document.querySelectorAll('.ol-item,.comp-row,.pm,.deb-item,.tm-item,.meth-item').forEach(el => { el.classList.add('fade-in'); io.observe(el); });
document.getElementById('contactForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = 'Envoi…'; btn.disabled = true;
  try { const r = await fetch(e.target.action, { method: 'POST', body: new FormData(e.target) }); if (r.ok) { e.target.style.display = 'none'; document.getElementById('formSuccess').style.display = 'block'; } }
  catch { btn.textContent = 'Erreur'; btn.disabled = false; }
});
