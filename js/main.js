/* ==========================================================================
   KINGDOM INFLUENCE CHURCH — MAIN JAVASCRIPT
   ========================================================================== */

(function () {
  'use strict';

  /* ----- 1. NAV — scroll + mobile menu ------------------------------------ */
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.nav__menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav__close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

  if (nav) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('nav--scrolled');
        nav.classList.remove('nav--transparent');
      } else {
        nav.classList.remove('nav--scrolled');
        if (nav.dataset.transparent === 'true') {
          nav.classList.add('nav--transparent');
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  const openMobileNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.add('mobile-nav--open');
    document.body.style.overflow = 'hidden';
  };
  const closeMobileNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.remove('mobile-nav--open');
    document.body.style.overflow = '';
  };

  if (menuBtn) menuBtn.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileNav(); });

  /* ----- 2. REVEAL on scroll ---------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('reveal--visible'));
  }

  /* ----- 3. GIVING amount selector ---------------------------------------- */
  const givingAmounts = document.querySelectorAll('.giving-amount');
  const customAmountInput = document.querySelector('#custom-amount');
  givingAmounts.forEach(btn => {
    btn.addEventListener('click', () => {
      givingAmounts.forEach(b => b.classList.remove('giving-amount--active'));
      btn.classList.add('giving-amount--active');
      const v = btn.dataset.amount;
      if (customAmountInput && v !== 'custom') customAmountInput.value = v;
      if (v === 'custom' && customAmountInput) customAmountInput.focus();
    });
  });

  /* ----- 4. FORMS — simulated submit -------------------------------------- */
  function handleFormSubmit(id, successMsg) {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const original = btn ? btn.textContent : '';
      if (btn) { btn.textContent = 'Sending...'; btn.disabled = true; }
      setTimeout(() => {
        showToast(successMsg || 'Submitted successfully!', 'success');
        form.reset();
        if (btn) { btn.textContent = original; btn.disabled = false; }
      }, 1200);
    });
  }
  handleFormSubmit('general-form',  "Your message has been sent. We'll be in touch soon!");
  handleFormSubmit('prayer-form',   "Your prayer request has been received. We're praying for you.");
  handleFormSubmit('pastoral-form', "Thank you. A pastor will reach out shortly.");
  handleFormSubmit('visit-form',    "Thank you! We'll send your visit guide shortly.");
  handleFormSubmit('newsletter-form', "You're subscribed! Welcome to the KIC family.");

  /* ----- 5. TOAST --------------------------------------------------------- */
  function showToast(message, type) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    toast.innerHTML = '<span>' + (type === 'success' ? '✓' : '!') + '</span><span>' + message + '</span>';
    Object.assign(toast.style, {
      position: 'fixed', bottom: '24px', left: '50%',
      transform: 'translateX(-50%) translateY(8px)',
      background: type === 'success' ? '#6E1B4A' : '#E84A8E',
      color: 'white', padding: '14px 22px', borderRadius: '40px',
      fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: '500',
      display: 'flex', alignItems: 'center', gap: '8px',
      boxShadow: '0 10px 32px rgba(0,0,0,0.25)', zIndex: '9999',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      opacity: '0', maxWidth: 'calc(100vw - 48px)', textAlign: 'center'
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(8px)';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  /* ----- 6. SMOOTH SCROLL ------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ----- 7. ACTIVE nav link ----------------------------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });

  /* ----- 8. EVENT / SERMON filter ---------------------------------------- */
  const filterBtns = document.querySelectorAll('[data-filter]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      const group = btn.closest('[data-filter-group]') || document;
      group.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('filter-active', 'filter-btn--active'));
      btn.classList.add('filter-active', 'filter-btn--active');
      const items = (btn.closest('section') || document).querySelectorAll('[data-category]');
      items.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  /* ----- 9. SERMON search ------------------------------------------------- */
  const sermonSearch = document.querySelector('#sermon-search');
  const sermonCards = document.querySelectorAll('.sermon-card');
  if (sermonSearch) {
    sermonSearch.addEventListener('input', () => {
      const q = sermonSearch.value.toLowerCase().trim();
      sermonCards.forEach(card => {
        const title = (card.querySelector('.sermon-card__title')?.textContent || '').toLowerCase();
        const speaker = (card.querySelector('.sermon-card__speaker')?.textContent || '').toLowerCase();
        const series = (card.querySelector('.sermon-card__series')?.textContent || '').toLowerCase();
        const match = title.includes(q) || speaker.includes(q) || series.includes(q);
        card.style.display = match || !q ? '' : 'none';
      });
    });
  }

  /* ----- 10. COUNTER animation ------------------------------------------- */
  function animateCounter(el, target, duration) {
    const start = performance.now();
    function update(time) {
      const elapsed = time - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * eased).toLocaleString() + (el.dataset.suffix || '');
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  const statNumbers = document.querySelectorAll('.stat-card__number[data-count]');
  if (statNumbers.length && 'IntersectionObserver' in window) {
    const statObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target, parseInt(entry.target.dataset.count, 10), 1800);
          statObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => statObs.observe(el));
  }

  /* ----- 11. GALLERY lightbox -------------------------------------------- */
  const galleryItems = document.querySelectorAll('.gallery__item');
  if (galleryItems.length) {
    let box = document.querySelector('.lightbox');
    if (!box) {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = '<button class="lightbox__close" aria-label="Close">✕</button><img class="lightbox__img" alt="" />';
      document.body.appendChild(box);
    }
    const img = box.querySelector('.lightbox__img');
    const close = () => { box.classList.remove('lightbox--open'); document.body.style.overflow = ''; };
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.querySelector('img')?.getAttribute('src');
        if (!src) return;
        img.src = src;
        box.classList.add('lightbox--open');
        document.body.style.overflow = 'hidden';
      });
    });
    box.querySelector('.lightbox__close').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ----- 12. CONTACT TABS ------------------------------------------------ */
  const tabs = document.querySelectorAll('.contact-tab');
  const panels = document.querySelectorAll('.contact-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('contact-tab--active'));
      panels.forEach(p => p.classList.remove('contact-panel--active'));
      tab.classList.add('contact-tab--active');
      const target = document.getElementById('panel-' + tab.dataset.tab);
      if (target) target.classList.add('contact-panel--active');
    });
  });
  document.querySelectorAll('.prayer-cat').forEach(c => {
    c.addEventListener('click', () => {
      document.querySelectorAll('.prayer-cat').forEach(x => x.classList.remove('prayer-cat--active'));
      c.classList.add('prayer-cat--active');
    });
  });

  /* ----- 13. FREQ buttons (Give) ----------------------------------------- */
  document.querySelectorAll('.freq-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.freq-btn').forEach(x => x.classList.remove('freq-btn--active'));
      b.classList.add('freq-btn--active');
    });
  });

  /* ----- 14. VIDEO hero autoplay safety (mobile) ------------------------- */
  // Some Android browsers won't autoplay until a user interacts.
  // We try to play once, and if it fails we listen for the first touch.
  const heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    const tryPlay = () => heroVideo.play().catch(() => {});
    tryPlay();
    document.addEventListener('touchstart', tryPlay, { once: true, passive: true });
  }
})();
