/* =============================================
   MOHD RAZA — PORTFOLIO
   main.js
   ============================================= */

/* ---------- DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initTyped();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initScrollTop();
  initActiveNav();
  initContactForm();
});

/* =============================================
   THEME TOGGLE (Dark / Light)
   ============================================= */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon   = document.getElementById('themeIcon');
  const saved  = localStorage.getItem('theme') || 'dark';

  applyTheme(saved);

  toggle.addEventListener('click', () => {
    const next = document.body.classList.contains('light') ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light');
      icon.textContent = '☀️';
    } else {
      document.body.classList.remove('light');
      icon.textContent = '🌙';
    }
  }
}

/* =============================================
   TYPING EFFECT
   ============================================= */
function initTyped() {
  const el     = document.getElementById('typed-text');
  const words  = [
    'Frontend Developer',
    'BCA Student @ IGNOU',
    'UI/UX Enthusiast',
    'Open Source Learner',
    'React Explorer'
  ];
  let wIdx = 0, cIdx = 0, isDeleting = false;

  function type() {
    const word = words[wIdx];
    el.textContent = isDeleting
      ? word.slice(0, cIdx--)
      : word.slice(0, cIdx++);

    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && cIdx > word.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && cIdx < 0) {
      isDeleting = false;
      cIdx = 0;
      wIdx = (wIdx + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

/* =============================================
   STICKY NAVBAR + SCROLL EFFECT
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* =============================================
   MOBILE MENU
   ============================================= */
function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

/* =============================================
   SCROLL REVEAL
   ============================================= */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

/* =============================================
   SCROLL-TO-TOP BUTTON
   ============================================= */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================= */
function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (link) link.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    // Simulate async submission
    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'block';
    }, 1400);
  });
}

/* =============================================
   HERO SCROLL INDICATOR
   ============================================= */
document.getElementById('heroScroll')?.addEventListener('click', () => {
  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
});
