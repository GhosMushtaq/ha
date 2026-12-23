/**
 * HA Software House — Main Interactive Script
 * Pure Vanilla JS: Navigation, Watercolor Cursor Glow, Scroll Reveals,
 * Portfolio Filters, Project Modal, and Contact Form Handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCursorWatercolor();
  initScrollReveal();
  initPortfolioFilter();
  initProjectModal();
  initContactForm();
});

/* 1. Sticky Navbar & Mobile Drawer */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* 2. Subtle Watercolor Cursor Wash */
function initCursorWatercolor() {
  const glow = document.querySelector('.wc-cursor-glow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

  let rafId = null;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    glow.style.opacity = '1';

    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        glow.style.left = `${targetX}px`;
        glow.style.top = `${targetY}px`;
        rafId = null;
      });
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
}

/* 3. Smooth Scroll Reveal */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((el) => observer.observe(el));
}

/* 4. Portfolio Category Filtering */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* 5. Portfolio Project Detail Modal */
function initProjectModal() {
  const backdrop = document.getElementById('project-modal');
  if (!backdrop) return;

  const titleEl = backdrop.querySelector('#modal-title');
  const tagEl = backdrop.querySelector('#modal-tag');
  const descEl = backdrop.querySelector('#modal-desc');
  const stackEl = backdrop.querySelector('#modal-stack');
  const closeBtn = backdrop.querySelector('.modal__close');

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      if (!card) return;

      titleEl.textContent = card.dataset.title || '';
      tagEl.textContent = card.dataset.tag || '';
      descEl.textContent = card.dataset.summary || '';

      stackEl.innerHTML = '';
      const techs = (card.dataset.stack || '').split(',').map((t) => t.trim()).filter(Boolean);
      techs.forEach((tech) => {
        const pill = document.createElement('span');
        pill.className = 'pill';
        pill.textContent = tech;
        stackEl.appendChild(pill);
      });

      backdrop.classList.add('open');
    });
  });

  const closeModal = () => backdrop.classList.remove('open');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });
}

/* 6. Contact Form Validation & Feedback */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (name.length < 2) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your full name (at least 2 characters).';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid email address.';
      return;
    }

    if (message.length < 10) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please tell us a bit more about your project (at least 10 characters).';
      return;
    }

    statusEl.classList.add('success');
    statusEl.textContent = `Thank you, ${name}! Your message has been received by HA Software House. We will get back to you within 24 hours.`;
    form.reset();
  });
}
