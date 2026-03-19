import './style.css';

// ========================================
// Shared functionality for all inner pages
// ========================================

// Sticky Header
function setupHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });
}

// Mobile Menu
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// Scroll to Top
function setupScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Scroll Reveal
function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.product-card, .service-card, .trust-card, .cert-card, .capability-block, .stat-block, .contact-grid, .about-page-grid').forEach((el, i) => {
    el.classList.add('reveal');
    (el as HTMLElement).style.transitionDelay = `${Math.min(i * 0.06, 0.3)}s`;
    observer.observe(el);
  });
}

// Contact Form submit handler
function setupForm() {
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  if (!form) return;
  form.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn') as HTMLButtonElement;
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> INQUIRY SENT!';
    btn.style.background = '#2d8a5e';
    btn.style.borderColor = '#2d8a5e';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.borderColor = '';
      form.reset();
    }, 3000);
  });
}

// Collection page category filter
function setupCollectionFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sections = document.querySelectorAll('.collection-section');
  if (!filterBtns.length || !sections.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      sections.forEach(section => {
        const el = section as HTMLElement;
        if (filter === 'all' || el.getAttribute('data-category') === filter) {
          el.style.display = '';
        } else {
          el.style.display = 'none';
        }
      });
    });
  });

  // If URL has hash, auto-filter to that category
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const matchBtn = document.querySelector(`.filter-btn[data-filter="${hash}"]`) as HTMLElement;
    if (matchBtn) {
      matchBtn.click();
      // Scroll to the section
      setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setupHeader();
  setupMobileMenu();
  setupScrollTop();
  setupReveal();
  setupForm();
  setupCollectionFilter();
});
