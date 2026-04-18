/* ────────────────────────────────────────
   AMANJ AMJADI — PORTFOLIO JAVASCRIPT
   ────────────────────────────────────────
   Features:
   - Particle canvas background
   - Smooth typewriter effect
   - Scroll-based reveals + navbar
   - Animated skill bars
   - Active nav link highlighting
   - Mobile hamburger menu
   ─────────────────────────────────────── */

'use strict';

/* ── DOM READY ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initTypewriter();
  initParticles();
  initScrollReveal();
  initSkillBars();
  initActiveNav();
  initScrollIndicator();
  initCarousels();
});

/* ══════════════════════════════════════
   NAVBAR — shrink on scroll
   ══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════
   HAMBURGER MENU
   ══════════════════════════════════════ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });
}

/* ══════════════════════════════════════
   TYPEWRITER EFFECT
   ══════════════════════════════════════ */
function initTypewriter() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Senior Flutter Developer',
    'Mobile App Architect',
    'RFID Systems Engineer',
    'AI-Assisted Developer',
    'App Security Specialist',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let pauseTimer = null;

  const TYPING_SPEED   = 70;
  const DELETING_SPEED = 38;
  const PAUSE_AFTER    = 2200;
  const PAUSE_BEFORE   = 400;

  function tick() {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    el.textContent = current.slice(0, charIdx);

    let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

    if (!isDeleting && charIdx === current.length) {
      // Done typing — pause then delete
      delay = PAUSE_AFTER;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      // Done deleting — move to next phrase
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = PAUSE_BEFORE;
    }

    pauseTimer = setTimeout(tick, delay);
  }

  tick();
}

/* ══════════════════════════════════════
   PARTICLE CANVAS
   ══════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles;
  const PARTICLE_COUNT = 60;
  const CONNECT_DIST   = 130;

  const COLORS = ['rgba(56,189,248,', 'rgba(129,140,248,', 'rgba(52,211,153,'];

  class Particle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x  = Math.random() * W;
      this.y  = initial ? Math.random() * H : Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r  = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.5 + 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    if (!particles) {
      particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length - 1; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT_DIST) {
          const opacity = (1 - dist / CONNECT_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56,189,248,${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  let raf;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    raf = requestAnimationFrame(animate);
  }

  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();
  animate();

  // Stop animation when hero is out of view (performance)
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!raf) animate();
    } else {
      cancelAnimationFrame(raf);
      raf = null;
    }
  }, { threshold: 0 });
  observer.observe(canvas);
}

/* ══════════════════════════════════════
   SCROLL REVEAL
   ══════════════════════════════════════ */
function initScrollReveal() {
  // Mark all key elements
  const targets = document.querySelectorAll(
    '.section-header, .about-grid, .skill-category, ' +
    '.timeline-item, .project-card, .cert-card, ' +
    '.contact-info, .contact-cta, .about-stats'
  );

  targets.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger children in a grid
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════
   SKILL BARS
   ══════════════════════════════════════ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const width = el.dataset.w;
          // Slight stagger per bar
          const idx = [...fills].indexOf(el);
          setTimeout(() => {
            el.style.width = width + '%';
          }, idx * 60);
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.2 }
  );

  fills.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════
   ACTIVE NAV LINK
   ══════════════════════════════════════ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.dataset.section === entry.target.id
            );
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => io.observe(s));
}

/* ══════════════════════════════════════
   SCROLL INDICATOR — hide after scroll
   ══════════════════════════════════════ */
function initScrollIndicator() {
  const indicator = document.getElementById('scroll-indicator');
  if (!indicator) return;

  const handler = () => {
    if (window.scrollY > 80) {
      indicator.style.opacity = '0';
      indicator.style.pointerEvents = 'none';
      window.removeEventListener('scroll', handler);
    }
  };
  window.addEventListener('scroll', handler, { passive: true });
}

/* ══════════════════════════════════════
   SMOOTH ANCHOR SCROLL (for older Safari)
   ══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══════════════════════════════════════
   PROJECT IMAGE CAROUSELS
   ══════════════════════════════════════ */
function initCarousels() {
  const carousels = [
    { id: 'plantic-carousel',  dotsId: 'plantic-dots'  },
    { id: 'v2rayv-carousel',   dotsId: 'v2rayv-dots'   },
    { id: 'brookli-carousel',  dotsId: 'brookli-dots'  },
    { id: 'alef-carousel',     dotsId: 'alef-dots'     },
  ];

  carousels.forEach(({ id, dotsId }) => {
    const carousel = document.getElementById(id);
    const dotsContainer = document.getElementById(dotsId);
    if (!carousel || !dotsContainer) return;

    const slides = carousel.querySelectorAll('.proj-slide');
    const dots   = dotsContainer.querySelectorAll('.cdot');
    if (slides.length < 2) return;

    let current   = 0;
    let timer     = null;
    const DELAY   = 3200;

    function goTo(idx) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    function startAuto() {
      timer = setInterval(() => goTo(current + 1), DELAY);
    }

    function stopAuto() {
      clearInterval(timer);
      timer = null;
    }

    // Dot click navigation
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopAuto();
        goTo(i);
        startAuto();
      });
    });

    // Pause on hover
    carousel.closest('.project-card')?.addEventListener('mouseenter', stopAuto);
    carousel.closest('.project-card')?.addEventListener('mouseleave', startAuto);

    startAuto();
  });
}
