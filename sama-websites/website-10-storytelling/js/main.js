/**
 * WEBSITE 10 — STORYTELLING STUDENT JOURNEY
 * SAMA Formation — HistoiresMéd
 * JavaScript: Navigation, Accordion, Animations, Form, Back to Top
 */

'use strict';

/* ============================================================
   1. DOM READY WRAPPER
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initHamburger();
  initScrollAnimations();
  initFAQAccordion();
  initBackToTop();
  initContactForm();
  initSmoothScroll();
  initImageFallbacks();
});

/* ============================================================
   2. NAVBAR — scroll effect
   ============================================================ */
function initNavbar() {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;

  function handleScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load
}

/* ============================================================
   3. HAMBURGER MENU
   ============================================================ */
function initHamburger() {
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function () {
    var isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ============================================================
   4. SCROLL ANIMATIONS — IntersectionObserver
   ============================================================ */
function initScrollAnimations() {
  var elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    elements.forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger sibling animations
          var siblings = entry.target.parentElement
            ? Array.from(entry.target.parentElement.querySelectorAll('.animate-on-scroll:not(.visible)'))
            : [];
          var idx = siblings.indexOf(entry.target);
          var delay = Math.min(idx * 80, 400);

          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

/* ============================================================
   5. FAQ ACCORDION
   ============================================================ */
function initFAQAccordion() {
  var faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(function (item) {
    var btn    = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', function () {
      var isExpanded = btn.getAttribute('aria-expanded') === 'true';

      // Close all other items
      faqItems.forEach(function (other) {
        if (other !== item) {
          var otherBtn    = other.querySelector('.faq-question');
          var otherAnswer = other.querySelector('.faq-answer');
          if (otherBtn && otherAnswer) {
            otherBtn.setAttribute('aria-expanded', 'false');
            otherAnswer.style.maxHeight = '0';
          }
        }
      });

      // Toggle current
      if (isExpanded) {
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
      } else {
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ============================================================
   6. BACK TO TOP
   ============================================================ */
function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   7. CONTACT FORM — async submission to web3forms
   ============================================================ */
function initContactForm() {
  var form    = document.getElementById('contactForm');
  var success = document.getElementById('formSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalHTML = submitBtn ? submitBtn.innerHTML : '';

    // Loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Envoi en cours...</span>';
    }

    try {
      var formData = new FormData(form);
      var response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      var data = await response.json();

      if (data.success) {
        form.style.display = 'none';
        success.style.display = 'block';
        // Scroll to success message
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Form error:', err);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
      }
      // Show error feedback
      var errorMsg = form.querySelector('.form-error');
      if (!errorMsg) {
        errorMsg = document.createElement('p');
        errorMsg.className = 'form-error';
        errorMsg.style.cssText = 'color:#C75B3A;font-size:.88rem;margin-top:.75rem;font-style:italic;text-align:center;';
        form.appendChild(errorMsg);
      }
      errorMsg.textContent = "Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.";
    }
  });
}

/* ============================================================
   8. SMOOTH SCROLL for anchor links (supplement CSS)
   ============================================================ */
function initSmoothScroll() {
  var navH = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72',
    10
  );

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      var targetTop = target.getBoundingClientRect().top + window.pageYOffset - navH - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   9. IMAGE FALLBACKS — placeholder styling when images missing
   ============================================================ */
function initImageFallbacks() {
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      var parent = img.parentElement;
      if (parent) {
        parent.classList.add('no-img');
        img.style.display = 'none';
      }
    });
  });
}

/* ============================================================
   10. NARRATIVE SCROLL — subtle parallax on hero portrait
   ============================================================ */
(function initHeroParallax() {
  var portrait = document.querySelector('.hero-portrait img');
  if (!portrait || window.innerWidth < 768) return;

  var ticking = false;

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        var scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
          portrait.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ============================================================
   11. ACTIVE NAV LINK HIGHLIGHT on scroll
   ============================================================ */
(function initActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navItems  = document.querySelectorAll('#navLinks a[href^="#"]');
  if (!sections.length || !navItems.length) return;

  var navH = 80;

  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY + navH + 40;
    var currentId = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navItems.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
})();

/* ============================================================
   12. DAY TIMELINE — animate items one by one on scroll
   ============================================================ */
(function initDayTimeline() {
  var dayItems = document.querySelectorAll('.day-item');
  if (!dayItems.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '0';
          entry.target.style.transform = 'translateX(-20px)';
          entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

          setTimeout(function () {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
          }, parseInt(entry.target.dataset.delay || 0, 10));

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  dayItems.forEach(function (item, idx) {
    item.dataset.delay = idx * 120;
    item.style.opacity = '0';
    observer.observe(item);
  });
})();

/* ============================================================
   13. STEP ITEMS — staggered entrance
   ============================================================ */
(function initStepAnimations() {
  var stepItems = document.querySelectorAll('.step-item');
  if (!stepItems.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  stepItems.forEach(function (item, idx) {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-24px)';
    item.style.transition = 'opacity 0.5s ease ' + (idx * 100) + 'ms, transform 0.5s ease ' + (idx * 100) + 'ms';
    observer.observe(item);
  });
})();

/* ============================================================
   14. COMPETENCE ITEMS — sequential reveal
   ============================================================ */
(function initCompetenceAnimations() {
  var items = document.querySelectorAll('.competence-item');
  if (!items.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach(function (item, idx) {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-16px)';
    item.style.transition = 'opacity 0.45s ease ' + (idx * 80) + 'ms, transform 0.45s ease ' + (idx * 80) + 'ms, background 0.3s ease, box-shadow 0.3s ease';
    observer.observe(item);
  });
})();

/* ============================================================
   15. PULL QUOTES — slight scale-in effect
   ============================================================ */
(function initPullQuoteAnimations() {
  var quotes = document.querySelectorAll('.pull-quote');
  if (!quotes.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'scale(1)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  quotes.forEach(function (quote) {
    quote.style.opacity = '0';
    quote.style.transform = 'scale(0.97)';
    quote.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(quote);
  });
})();

/* ============================================================
   16. PORTRAIT CARDS — hover tilt effect
   ============================================================ */
(function initPortraitTilt() {
  var cards = document.querySelectorAll('.portrait-card');
  if (!cards.length) return;

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      var y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
      card.style.transform = 'translateY(-4px) rotateY(' + x + 'deg) rotateX(' + y + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = 'translateY(0) rotateY(0) rotateX(0)';
      card.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease';
    });
  });
})();

/* ============================================================
   17. TARIF CARDS — entrance animation
   ============================================================ */
(function initTarifAnimations() {
  var cards = document.querySelectorAll('.tarif-card');
  if (!cards.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = entry.target.classList.contains('tarif-card--featured')
            ? 'scale(1.02) translateY(0)'
            : 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach(function (card, idx) {
    card.style.opacity = '0';
    card.style.transform = card.classList.contains('tarif-card--featured')
      ? 'scale(0.97) translateY(20px)'
      : 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease ' + (idx * 120) + 'ms, transform 0.5s ease ' + (idx * 120) + 'ms, border-color 0.3s ease, box-shadow 0.3s ease';
    observer.observe(card);
  });
})();

/* ============================================================
   18. CHAPTER NUMBERS — count-up appearance
   ============================================================ */
(function initChapterNumbers() {
  var nums = document.querySelectorAll('.chapter-number');
  if (!nums.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  nums.forEach(function (num) {
    num.style.opacity = '0';
    num.style.transition = 'opacity 1s ease';
    observer.observe(num);
  });
})();

/* ============================================================
   19. FINANCEMENT CARDS — staggered fade-in
   ============================================================ */
(function initFinancementAnimations() {
  var cards = document.querySelectorAll('.financement-card');
  if (!cards.length || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  cards.forEach(function (card, idx) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    card.style.transition = 'opacity 0.45s ease ' + (idx * 90) + 'ms, transform 0.45s ease ' + (idx * 90) + 'ms, border-color 0.3s ease, box-shadow 0.3s ease';
    observer.observe(card);
  });
})();

/* ============================================================
   20. UTILITY — Reduced motion respect
   ============================================================ */
(function respectReducedMotion() {
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!mq || !mq.matches) return;

  // Disable all CSS transitions and animations
  var style = document.createElement('style');
  style.textContent = '*, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }';
  document.head.appendChild(style);

  // Show all animated elements immediately
  document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
    el.classList.add('visible');
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
})();
