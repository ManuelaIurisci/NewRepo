/* What If — main.js */
(function () {
  // Mobile menu toggle
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      toggle.textContent = expanded ? 'Menu' : 'Chiudi';
    });
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Year stamp
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // Form fake submit
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('[data-status]');
      if (status) {
        status.textContent = 'Grazie! Ti ricontatteremo entro 24 ore.';
        status.style.color = 'var(--accent)';
      }
      form.reset();
    });
  }
})();
