/* ============================================================
   MANTENIMIENTO FRANCISCO — JavaScript Principal
   ============================================================ */

// --- Header scroll effect ---
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// --- Hamburger / Mobile Nav ---
const hamburger = document.querySelector('.hamburger');
const navMobile = document.querySelector('.nav-mobile');
if (hamburger && navMobile) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMobile.classList.toggle('open');
    document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
  });
}

// --- Mega Menu (desktop click fallback for touch) ---
document.querySelectorAll('.nav__item').forEach(item => {
  const link = item.querySelector('.nav__link');
  const drop = item.querySelector('.mega-drop');
  if (!drop) return;

  // Click toggle for tablets
  link.addEventListener('click', (e) => {
    if (window.innerWidth < 1024) return;
    e.preventDefault();
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.nav__item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Close mega menu on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav__item')) {
    document.querySelectorAll('.nav__item').forEach(i => i.classList.remove('open'));
  }
});

// --- Active nav link ---
const currentPath = window.location.pathname;
document.querySelectorAll('.nav__link, .nav-mobile__link, .nav-mobile__sub').forEach(link => {
  const href = link.getAttribute('href');
  if (!href) return;
  const linkPath = new URL(href, window.location.href).pathname;
  if (linkPath === currentPath || (currentPath.endsWith('/') && linkPath === currentPath.slice(0, -1))) {
    link.classList.add('active');
  }
});

// --- FAQ Accordion ---
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isOpen = btn.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-question').forEach(b => {
      b.classList.remove('open');
      b.parentElement.querySelector('.faq-answer').classList.remove('open');
    });

    // Toggle this one
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

// --- Lightbox ---
const lightboxImages = [];
let lightboxIndex = 0;
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
  const lbImg = lightbox.querySelector('.lightbox__img');
  const lbClose = lightbox.querySelector('.lightbox__close');
  const lbPrev = lightbox.querySelector('.lightbox__prev');
  const lbNext = lightbox.querySelector('.lightbox__next');
  const lbCounter = lightbox.querySelector('.lightbox__counter');

  // Build image list from gallery
  document.querySelectorAll('.gallery-item').forEach((item, idx) => {
    const img = item.querySelector('img');
    if (img) lightboxImages.push({ src: img.src, alt: img.alt || '' });

    item.addEventListener('click', () => {
      lightboxIndex = idx;
      openLightbox();
    });
  });

  function openLightbox() {
    lbImg.src = lightboxImages[lightboxIndex].src;
    lbImg.alt = lightboxImages[lightboxIndex].alt;
    if (lbCounter) lbCounter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  if (lbPrev) lbPrev.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    openLightbox();
  });
  if (lbNext) lbNext.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
    openLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
    if (e.key === 'ArrowRight' && lbNext) lbNext.click();
  });
}

// --- Scroll Reveal ---
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}

// --- Contact Form ---
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // Simulate send (replace with real endpoint / EmailJS / Formspree)
    setTimeout(() => {
      btn.textContent = '¡Mensaje Enviado!';
      btn.style.background = '#38A169';
      setTimeout(() => {
        btn.textContent = orig;
        btn.disabled = false;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    }, 1200);
  });
}

// --- Smooth scroll for in-page anchors ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
