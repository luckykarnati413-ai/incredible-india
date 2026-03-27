/* ============================================================
   INCREDIBLE INDIA — Shared JavaScript
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVBAR SCROLL STATE ──────────────────────────────────
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // ── ACTIVE NAV LINK ──────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── HAMBURGER MENU ────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // ── TABS ──────────────────────────────────────────────────
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    const targetId = tabGroup.dataset.target;
    const container = targetId ? document.getElementById(targetId) : tabGroup.nextElementSibling;
    if (!container) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const panelId = btn.dataset.tab;
        container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        const target = container.querySelector(`#${panelId}`);
        if (target) target.classList.add('active');
      });
    });
  });

  // ── ACCORDION ─────────────────────────────────────────────
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      // Close all siblings
      const siblings = item.parentElement?.querySelectorAll('.accordion-item') || [];
      siblings.forEach(sib => {
        sib.classList.remove('open');
        const sibBody = sib.querySelector('.accordion-body');
        if (sibBody) sibBody.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // ── BUDGET TOGGLE ─────────────────────────────────────────
  const budgetBtns = document.querySelectorAll('.budget-btn');
  const budgetPanels = document.querySelectorAll('.budget-panel');
  if (budgetBtns.length) {
    budgetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        budgetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const level = btn.dataset.level;
        budgetPanels.forEach(p => {
          p.classList.toggle('active', p.id === `budget-${level}`);
        });
      });
    });
    // Activate first by default
    budgetBtns[0]?.click();
  }

  // Destination search is handled inline on destinations.html (smart keyword expansion
  // map is required for queries like "nature", "adventure", etc. to work correctly).


  // ── ITINERARY PLANNER TOGGLE ───────────────────────────────
  const planBtns = document.querySelectorAll('.plan-btn');
  const planPanels = document.querySelectorAll('.plan-panel');
  if (planBtns.length) {
    planBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        planBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const id = btn.dataset.plan;
        planPanels.forEach(p => {
          p.classList.toggle('active', p.id === `plan-${id}`);
        });
      });
    });
    planBtns[0]?.click();
  }

  // ── SCROLL ANIMATIONS ─────────────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── STAGGER CHILDREN FADE ─────────────────────────────────
  document.querySelectorAll('.stagger-children').forEach(parent => {
    parent.querySelectorAll(':scope > *').forEach((child, i) => {
      child.classList.add('fade-up');
      child.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(child);
    });
  });

  // ── NEWSLETTER FORM ───────────────────────────────────────
  const nlForm = document.querySelector('.newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = nlForm.querySelector('input');
      if (input?.value) {
        const btn = nlForm.querySelector('button');
        const orig = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.style.background = 'linear-gradient(135deg, #00c9b1, #0077b6)';
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          input.value = '';
        }, 3000);
      }
    });
  }

  // ── COUNTER ANIMATION ─────────────────────────────────────
  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur    = 1800;
    const start  = performance.now();
    function update(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = Math.round(ease * target) + suffix;
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = '1';
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => statObserver.observe(el));

  // ── HERO CAROUSEL ─────────────────────────────────────────
  const heroCarousel = document.getElementById('hero-carousel');
  if (heroCarousel) {
    const slides = heroCarousel.querySelectorAll('.hero-slide');
    if (slides.length > 1) {
      let currentIndex = 0;
      let intervalId;

      const showSlide = (index) => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (index + slides.length) % slides.length;
        slides[currentIndex].classList.add('active');
      };

      const startAuto = () => {
        intervalId = setInterval(() => showSlide(currentIndex + 1), 6000);
      };

      startAuto();

      // Controls
      const prevBtn = heroCarousel.querySelector('.prev');
      const nextBtn = heroCarousel.querySelector('.next');
      if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => { clearInterval(intervalId); showSlide(currentIndex - 1); startAuto(); });
        nextBtn.addEventListener('click', () => { clearInterval(intervalId); showSlide(currentIndex + 1); startAuto(); });
      }
    }
  }

  // ── SCROLL REVEAL ANIMATIONS ──────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .scale-in');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -50px 0px', threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

});
