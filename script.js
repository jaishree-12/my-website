// ========== LOADING SCREEN ==========
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 600);
  }, 3000);
});

// ========== SCROLL FADE IN ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-section').forEach(el => observer.observe(el));

// ========== ABOUT CARDS ==========
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 150);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.about-card').forEach(card => cardObserver.observe(card));

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ========== ACTIVE NAV ==========
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#c8476a';
    }
  });
});

// ========== HERO FADE IN ==========
window.addEventListener('load', () => {
  const heroElements = document.querySelectorAll(
    '.hero-tag, .hero-title, .hero-sub, .btn-primary, .hero-image'
  );
  heroElements.forEach((el, i) => {
    setTimeout(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    }, i * 150 + 3200);
  });
});