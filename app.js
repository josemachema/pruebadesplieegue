/* ══════════════════════════════════════════════════════════
   Academia Stellar — app.js
   Handles: Navbar scroll, Mobile menu, Scroll animations,
            Counter animation, Form submission, Toast
   ══════════════════════════════════════════════════════════ */

'use strict';

/* ── Navbar scroll ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile hamburger ── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav-link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Intersection Observer for reveal animations ── */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();

/* ── Counter animation ── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num, .band-num');
  if (!counters.length) return;

  const easeOut = t => 1 - Math.pow(1 - t, 3);

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target || el.textContent, 10);
    const duration = 2000;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOut(progress) * target);
      el.textContent = value.toLocaleString('es-MX');
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('es-MX');
    };
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
})();

/* ── Toast helper ── */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('span').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ── Contact form ── */
(function initForm() {
  const form   = document.getElementById('contact-form');
  const btn    = document.getElementById('submit-form-btn');
  if (!form || !btn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Basic validation
    const name  = form['parent-name'].value.trim();
    const email = form['email'].value.trim();
    const grade = form['grade'].value;

    if (!name) {
      highlightField(form['parent-name'], 'Por favor ingresa tu nombre');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      highlightField(form['email'], 'Por favor ingresa un correo válido');
      return;
    }
    if (!grade) {
      highlightField(form['grade'], 'Por favor selecciona un nivel');
      return;
    }

    // Loading state
    btn.disabled = true;
    btn.querySelector('.btn-text').textContent = 'Enviando…';

    // Simulate async send (replace with real fetch call)
    await new Promise(resolve => setTimeout(resolve, 1400));

    btn.disabled = false;
    btn.querySelector('.btn-text').textContent = 'Enviar Solicitud';
    form.reset();
    showToast('¡Solicitud enviada! Te contactaremos pronto.');
  });

  function highlightField(field, message) {
    field.style.borderColor = '#e53e3e';
    field.focus();
    field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
    // Show inline hint
    let hint = field.parentElement.querySelector('.field-error');
    if (!hint) {
      hint = document.createElement('p');
      hint.className = 'field-error';
      hint.style.cssText = 'color:#e53e3e;font-size:.78rem;margin-top:.3rem;';
      field.parentElement.appendChild(hint);
    }
    hint.textContent = message;
    setTimeout(() => { hint.textContent = ''; }, 3000);
  }
})();

/* ── Smooth active nav highlight on scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.style.color    = isActive ? 'var(--gold)'             : '';
            link.style.background = isActive ? 'rgba(201,168,76,.1)' : '';
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(sec => observer.observe(sec));
})();

/* ── Parallax subtle on hero ── */
(function initParallax() {
  const heroImg = document.querySelector('.hero-img');
  if (!heroImg) return;

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();
