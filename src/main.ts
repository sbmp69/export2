import './style.css';

// ========================================
// Product Data
// ========================================
interface Product {
  name: string;
  category: string;
  tab: string;
  image: string;
}

const products: Product[] = [
  { name: 'Olympia Round Pull Handle', category: 'Cabinet Handles', tab: 'bestseller', image: '/images/cat-handles.png' },
  { name: 'Athena T-Bar Handle', category: 'Cabinet Handles', tab: 'bestseller', image: '/images/cat-knobs.png' },
  { name: 'Meridian Flush Knob', category: 'Decorative Knobs', tab: 'bestseller', image: '/images/cat-knobs.png' },
  { name: 'Vanguard Euro Hinge', category: 'Precision Hinges', tab: 'bestseller', image: '/images/cat-hinges.png' },
  { name: 'Sentinel Deadbolt', category: 'Locks & Latches', tab: 'bestseller', image: '/images/cat-locks.png' },
  { name: 'Celestia Arc Handle', category: 'Cabinet Handles', tab: 'featured', image: '/images/cat-handles.png' },
  { name: 'Titan Lock System', category: 'Locks & Latches', tab: 'featured', image: '/images/cat-locks.png' },
  { name: 'Aurora Crystal Knob', category: 'Decorative Knobs', tab: 'featured', image: '/images/cat-knobs.png' },
  { name: 'Nexus Concealed Hinge', category: 'Precision Hinges', tab: 'featured', image: '/images/cat-hinges.png' },
  { name: 'Atlas Drawer Pull', category: 'Appliance Pulls', tab: 'featured', image: '/images/cat-handles.png' },
  { name: 'Prism Edge Pull', category: 'Cabinet Handles', tab: 'newarrivals', image: '/images/cat-handles.png' },
  { name: 'Eclipse Mortise Lock', category: 'Locks & Latches', tab: 'newarrivals', image: '/images/cat-locks.png' },
  { name: 'Solaris Mushroom Knob', category: 'Decorative Knobs', tab: 'newarrivals', image: '/images/cat-knobs.png' },
  { name: 'Horizon Soft-Close Hinge', category: 'Precision Hinges', tab: 'newarrivals', image: '/images/cat-hinges.png' },
  { name: 'Zenith Appliance Pull', category: 'Appliance Pulls', tab: 'newarrivals', image: '/images/cat-locks.png' },
];

// ========================================
// Render Products
// ========================================
function renderProducts(tab: string) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const filtered = products.filter(p => p.tab === tab);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card reveal">
      <div class="product-card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-card-info">
        <p class="product-card-name">${p.name}</p>
        <p class="product-card-cat">${p.category}</p>
        <a href="#contact" class="product-card-link">SELECT OPTIONS</a>
      </div>
    </div>
  `).join('');

  observeReveal();
}

// ========================================
// Tab Switching
// ========================================
function setupTabs() {
  const tabs = document.querySelectorAll('.product-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabName = tab.getAttribute('data-tab');
      if (tabName) renderProducts(tabName);
    });
  });
}

// ========================================
// Hero Slider
// ========================================
function setupSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  let current = 0;
  let interval: number;

  function goTo(index: number) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAutoplay() {
    interval = window.setInterval(() => goTo(current + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(interval);
    startAutoplay();
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index') || '0');
      goTo(idx);
      resetAutoplay();
    });
  });

  startAutoplay();
}

// ========================================
// Sticky Header
// ========================================
function setupHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Active nav state
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.main-nav > .nav-link, .nav-dropdown > .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      const el = s as HTMLElement;
      if (window.scrollY >= el.offsetTop - 120) {
        current = el.id;
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${current}`) link.classList.add('active');
    });
  });
}

// ========================================
// Mobile Menu
// ========================================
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

// ========================================
// Scroll Reveal
// ========================================
function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

function setupReveal() {
  const selectors = '.cat-tile, .product-card, .service-card, .trust-card, .promo-grid, .section-title, .contact-grid';
  document.querySelectorAll(selectors).forEach((el, i) => {
    el.classList.add('reveal');
    (el as HTMLElement).style.transitionDelay = `${Math.min(i * 0.08, 0.4)}s`;
  });
  observeReveal();
}

// ========================================
// Scroll to Top
// ========================================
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

// ========================================
// Contact Form
// ========================================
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

// ========================================
// Smooth Scroll
// ========================================
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = (anchor as HTMLAnchorElement).getAttribute('href');
      if (href && href !== '#') {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ========================================
// Init
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('bestseller');
  setupTabs();
  setupSlider();
  setupHeader();
  setupMobileMenu();
  setupReveal();
  setupScrollTop();
  setupForm();
  setupSmoothScroll();
});
