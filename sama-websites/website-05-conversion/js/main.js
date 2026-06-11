/* =============================================
   SAMA PRO — HIGH CONVERSION JS
   Website 05 — Formation SAMA
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  // ---- Floating Nav: show/hide on scroll ----
  const floatingNav = document.getElementById('floatingNav');
  function handleFloatingNav() {
    if (!floatingNav) return;
    if (window.scrollY > 80) {
      floatingNav.style.opacity = '1';
      floatingNav.style.transform = 'translateX(-50%)';
    } else {
      floatingNav.style.opacity = '1';
      floatingNav.style.transform = 'translateX(-50%)';
    }
  }
  window.addEventListener('scroll', handleFloatingNav, { passive: true });

  // ---- Hamburger mobile menu ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
    document.addEventListener('click', function (e) {
      if (hamburger && !hamburger.contains(e.target) && navLinks && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ---- Back to Top ----
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    function handleBackToTop() {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    handleBackToTop();
  }

  // ---- Sticky Side CTA ----
  const stickySideCta = document.getElementById('stickyCtaSide');
  if (stickySideCta) {
    function handleSideCtaVisibility() {
      if (window.scrollY > 600) {
        stickySideCta.classList.add('visible');
      } else {
        stickySideCta.classList.remove('visible');
      }
    }
    window.addEventListener('scroll', handleSideCtaVisibility, { passive: true });
    handleSideCtaVisibility();
  }

  // ---- Scroll Animations ----
  const animElements = document.querySelectorAll('.animate-fade');
  if ('IntersectionObserver' in window && animElements.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, idx) {
        if (entry.isIntersecting) {
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, idx * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    animElements.forEach(function (el) { observer.observe(el); });
  } else {
    animElements.forEach(function (el) { el.classList.add('visible'); });
  }

  // ---- Section entrance animations via IntersectionObserver ----
  // Apply to key card/grid elements
  const targetSelectors = [
    '.icon-bullet-item',
    '.comp-num-item',
    '.prog-block',
    '.eval-step-item',
    '.debouche-card',
    '.salary-step',
    '.methode-row-item',
    '.step-h',
    '.validation-item',
    '.pricing-card',
    '.fin-card-dark',
    '.testi-card',
    '.faq-item',
    '.checklist-box',
    '.proof-stat'
  ];
  const cardElements = document.querySelectorAll(targetSelectors.join(','));
  if ('IntersectionObserver' in window && cardElements.length > 0) {
    const cardObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
          const idx = siblings.indexOf(el);
          setTimeout(function () {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, Math.min(idx * 80, 400));
          cardObserver.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    cardElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      cardObserver.observe(el);
    });
  }

  // ---- FAQ Accordion ----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isOpen = question.getAttribute('aria-expanded') === 'true';
      // Close all
      faqItems.forEach(function (other) {
        const otherQ = other.querySelector('.faq-question');
        const otherA = other.querySelector('.faq-answer');
        if (otherQ && otherA && other !== item) {
          otherQ.setAttribute('aria-expanded', 'false');
          otherA.style.maxHeight = '0px';
        }
      });
      // Toggle current
      if (isOpen) {
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0px';
      } else {
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ---- Contact Form (Web3Forms) ----
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours…';
      }
      const formData = new FormData(contactForm);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.success) {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Decrement places counter
            updatePlacesCount(-1);
          } else {
            alert('Une erreur s\'est produite. Veuillez réessayer ou nous contacter directement.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = originalText;
            }
          }
        })
        .catch(function () {
          alert('Erreur réseau. Vérifiez votre connexion internet et réessayez.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        });
    });
  }

  // ---- Places counter (urgency) ----
  function updatePlacesCount(delta) {
    const counters = ['placesCount', 'placesCount2', 'placesCount3'];
    counters.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        const current = parseInt(el.textContent) || 7;
        el.textContent = Math.max(1, current + delta);
      }
    });
  }

  // ---- Smooth scroll with nav offset ----
  const floatingNavEl = document.querySelector('.floating-nav');
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = floatingNavEl ? floatingNavEl.offsetHeight + 20 : 80;
        const pos = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top: pos, behavior: 'smooth' });
      }
    });
  });

  // ---- Progress bar animation on scroll ----
  const salaryBars = document.querySelectorAll('.salary-step-bar');
  if ('IntersectionObserver' in window && salaryBars.length > 0) {
    const barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.style.width;
          entry.target.style.width = '0%';
          requestAnimationFrame(function () {
            setTimeout(function () {
              entry.target.style.transition = 'width 1.2s ease';
              entry.target.style.width = targetWidth;
            }, 100);
          });
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    salaryBars.forEach(function (bar) {
      barObserver.observe(bar);
    });
  }

  // ---- Places bar fill animation ----
  const placesBarFill = document.querySelector('.places-bar-fill');
  if (placesBarFill) {
    const targetWidth = placesBarFill.style.width;
    placesBarFill.style.width = '0%';
    setTimeout(function () {
      placesBarFill.style.transition = 'width 1.5s ease';
      placesBarFill.style.width = targetWidth;
    }, 800);
  }

  // ---- Proof stat counters ----
  const proofStats = document.querySelectorAll('.proof-stat strong');
  if ('IntersectionObserver' in window && proofStats.length > 0) {
    const statsObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const raw = el.textContent;
          const numMatch = raw.match(/[\d,]+/);
          if (numMatch) {
            const num = parseInt(numMatch[0].replace(',', '').replace(' ', ''));
            const suffix = raw.replace(/[\d\s,]/g, '');
            if (!isNaN(num)) {
              let current = 0;
              const duration = 1200;
              const step = num / (duration / 16);
              const timer = setInterval(function () {
                current += step;
                if (current >= num) {
                  current = num;
                  clearInterval(timer);
                }
                el.textContent = Math.floor(current).toLocaleString('fr-FR') + suffix;
              }, 16);
            }
          }
          statsObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    proofStats.forEach(function (el) { statsObs.observe(el); });
  }

  // ---- Section reveal (h2 headings) ----
  const headings = document.querySelectorAll('.section-dark-panel h2, .section-light-panel h2, .testimonials-section h2, .faq-section h2, .contact-section h2, .cta-intercalaire h2');
  if ('IntersectionObserver' in window) {
    const headingObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          headingObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    headings.forEach(function (h) {
      h.style.opacity = '0';
      h.style.transform = 'translateY(20px)';
      h.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      headingObs.observe(h);
    });
  }

});
