const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));

const parallaxItems = [...document.querySelectorAll('[data-parallax]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyParallax() {
  if (reducedMotion || window.innerWidth < 1024) {
    parallaxItems.forEach((item) => item.style.transform = 'translate3d(0,0,0)');
    return;
  }

  const viewportH = window.innerHeight;

  parallaxItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const speed = parseFloat(item.dataset.speed || '0.06');
    const center = rect.top + rect.height / 2;
    const offset = (center - viewportH / 2) * speed;
    item.style.transform = `translate3d(0, ${offset * -1}px, 0)`;
  });
}

let ticking = false;
function requestParallax() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      applyParallax();
      ticking = false;
    });
    ticking = true;
  }
}

function hydrateFormMetadata() {
  const uaField = document.getElementById('user-agent-field');
  const submittedAtField = document.getElementById('submitted-at-field');
  const ipField = document.getElementById('ip-publica-field');

  if (uaField) uaField.value = navigator.userAgent || '';
  if (submittedAtField) submittedAtField.value = new Date().toISOString();

  if (ipField) {
    fetch('https://api.ipify.org?format=json', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data && data.ip) ipField.value = data.ip;
      })
      .catch(() => {
        ipField.value = '';
      });
  }
}

function handleFormStatus() {
  const statusBox = document.getElementById('form-status');
  const params = new URLSearchParams(window.location.search);
  if (!statusBox) return;

  const status = params.get('contact');
  if (!status) return;

  statusBox.hidden = false;
  if (status === 'ok') {
    statusBox.className = 'form-status is-success';
    statusBox.textContent = 'Solicitud enviada correctamente. Revisaremos el requerimiento y responderemos a la brevedad.';
  } else {
    statusBox.className = 'form-status is-error';
    statusBox.textContent = 'No fue posible enviar la solicitud. Intenta nuevamente o escríbenos a info@coachcca.com.';
  }
}

handleFormStatus();
hydrateFormMetadata();
window.addEventListener('scroll', requestParallax, { passive: true });
window.addEventListener('resize', requestParallax);
window.addEventListener('load', requestParallax);
