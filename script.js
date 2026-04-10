/* ============ SCROLL REVEAL ============ */
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

function checkReveal() {
  const windowH = window.innerHeight;
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowH - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', checkReveal, { passive: true });
window.addEventListener('resize', checkReveal);
checkReveal();

/* ============ BURGER ============ */
const burger = document.getElementById('burger');
const navbar = document.getElementById('navbar');
if (burger && navbar) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navbar.classList.toggle('show');
  });
  // Fermer en cliquant sur un lien
  navbar.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      burger.classList.remove('active');
      navbar.classList.remove('show');
    });
  });
}

/* ============ CAROUSEL ============ */
const track = document.querySelector('.carousel-track');
if (track) {
  const items = document.querySelectorAll('.carousel-item');
  const nextBtn = document.querySelector('.carousel-arrow.right');
  const prevBtn = document.querySelector('.carousel-arrow.left');
  let index = 0;

  function updateCarousel() {
    const width = items[0].clientWidth;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (index < items.length - 3) { index++; updateCarousel(); }
  });
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (index > 0) { index--; updateCarousel(); }
  });
  window.addEventListener('resize', updateCarousel);
}

/* ============ CONTACT FORM ============ */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    // Validation
    form.querySelectorAll('[required]').forEach(field => {
      const group = field.closest('.form-group');
      group.classList.remove('has-error');
      field.classList.remove('error');

      if (field.type === 'email') {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        if (!emailOk) { group.classList.add('has-error'); field.classList.add('error'); valid = false; }
      } else if (!field.value.trim()) {
        group.classList.add('has-error'); field.classList.add('error'); valid = false;
      }
    });

    if (!valid) return;

    // Simulate send
    const btn = form.querySelector('.btn-send');
    const btnText = btn.querySelector('.btn-text');
    const loader = btn.querySelector('.btn-loader');
    btnText.style.display = 'none';
    loader.style.display = 'inline';
    btn.disabled = true;

    setTimeout(() => {
      btn.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) { success.style.display = 'block'; }
    }, 1200);
  });

  // Clear errors on input
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', () => {
      const group = field.closest('.form-group');
      group.classList.remove('has-error');
      field.classList.remove('error');
    });
  });
}
