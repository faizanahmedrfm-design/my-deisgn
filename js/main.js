/* ============================================
   NUDA SKINCARE — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navigation scroll behavior ─────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile menu toggle ──────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Active nav link ─────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .mobile-menu__links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Intersection Observer (scroll animations) */
  const animatedEls = document.querySelectorAll('.fade-up, .fade-in');
  if (animatedEls.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    animatedEls.forEach(el => observer.observe(el));
  }

  /* ── Smooth scroll for anchor links ─────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Shop filters ────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const shopCards  = document.querySelectorAll('.shop-card');
  if (filterBtns.length && shopCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        shopCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            setTimeout(() => card.style.opacity = '1', 10);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });
  }

  /* ── Newsletter form ─────────────────────── */
  const newsletterForms = document.querySelectorAll('.newsletter__form, .newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        showToast('🌿 You\'re subscribed! Welcome to Nuda.');
        input.value = '';
      }
    });
  });

  /* ── Contact form ────────────────────────── */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        showToast('Message sent! We\'ll be in touch soon.');
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1200);
    });
  }

  /* ── Add to cart animation ───────────────── */
  document.querySelectorAll('.shop-card__add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest('.shop-card');
      const name = card?.querySelector('.shop-card__name')?.textContent || 'Product';
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
      btn.style.background = 'var(--sage-dark)';
      showToast(`${name} added to cart`);
      setTimeout(() => {
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
        btn.style.background = '';
      }, 2000);
    });
  });

  /* ── Wishlist toggle ─────────────────────── */
  document.querySelectorAll('.shop-card__wishlist').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('wishlisted');
      const svg = btn.querySelector('svg');
      if (btn.classList.contains('wishlisted')) {
        svg.style.fill = 'currentColor';
        showToast('Added to wishlist');
      } else {
        svg.style.fill = 'none';
      }
    });
  });

  /* ── Parallax hero ───────────────────────── */
  const heroVisual = document.querySelector('.hero__visual');
  if (heroVisual) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.3;
      heroVisual.style.transform = `translateY(${y}px)`;
    }, { passive: true });
  }

  /* ── Counter animation ───────────────────── */
  const statNums = document.querySelectorAll('.stat__num[data-target]');
  if (statNums.length) {
    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(num => countObserver.observe(num));
  }

  function animateCounter(el) {
    const target  = parseInt(el.dataset.target, 10);
    const suffix  = el.dataset.suffix || '';
    const duration = 1600;
    const step    = 16;
    const steps   = duration / step;
    const inc     = target / steps;
    let current   = 0;
    const timer   = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = Math.floor(current).toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, step);
  }

  /* ── Toast notification ──────────────────── */
  let toastTimer;
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `
        <svg class="toast__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span class="toast__msg"></span>`;
      document.body.appendChild(toast);
    }
    toast.querySelector('.toast__msg').textContent = message;
    clearTimeout(toastTimer);
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ── Sticky nav active on scroll (homepage sections) */
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.nav__links a').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => sectionObserver.observe(s));
  }

  /* ── Image placeholder SVGs ──────────────── */
  document.querySelectorAll('.hero__img-svg, .philosophy__img-svg, .why__img-svg').forEach(svg => {
    svg.innerHTML = `
      <svg viewBox="0 0 200 250" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 20C100 20 40 60 40 130C40 175 65 200 100 200C135 200 160 175 160 130C160 60 100 20 100 20Z"
              fill="currentColor" opacity="0.2"/>
        <circle cx="100" cy="120" r="35" fill="currentColor" opacity="0.15"/>
        <path d="M85 95C85 95 78 108 80 122C82 136 90 148 100 150C110 152 118 140 120 126C122 112 115 95 115 95"
              stroke="currentColor" stroke-width="2" fill="none" opacity="0.3"/>
      </svg>`;
  });

  /* ── Back to top (if button exists) ─────── */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Lazy-load placeholder gradients ─────── */
  document.querySelectorAll('[data-placeholder-color]').forEach(el => {
    el.style.background = el.dataset.placeholderColor;
  });

});
