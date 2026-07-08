document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollAnimations();
  initFAQ();
  initForms();
  highlightActiveNav();
});

function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }
}

function highlightActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        form.reset();
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
      }, 2500);
    });
  });
}

function populateMakeSelect(selectEl, includeAll = true) {
  if (!selectEl) return;
  const makes = [...new Set(VEHICLES.map(v => v.make))].sort();
  selectEl.innerHTML = includeAll
    ? '<option value="">All Makes</option>'
    : '<option value="">Select Make</option>';
  makes.forEach(make => {
    selectEl.innerHTML += `<option value="${make}">${make}</option>`;
  });
}

function populateModelSelect(selectEl, make) {
  if (!selectEl) return;
  const models = make
    ? [...new Set(VEHICLES.filter(v => v.make === make).map(v => v.model))].sort()
    : [...new Set(VEHICLES.map(v => v.model))].sort();
  selectEl.innerHTML = '<option value="">All Models</option>';
  models.forEach(model => {
    selectEl.innerHTML += `<option value="${model}">${model}</option>`;
  });
}

function populateYearSelect(selectEl) {
  if (!selectEl) return;
  const years = [...new Set(VEHICLES.map(v => v.year))].sort((a, b) => b - a);
  selectEl.innerHTML = '<option value="">Any Year</option>';
  years.forEach(year => {
    selectEl.innerHTML += `<option value="${year}">${year}</option>`;
  });
}

function populatePriceSelect(selectEl) {
  if (!selectEl) return;
  const ranges = [
    { label: 'Any Price', value: '' },
    { label: 'Under $35,000', value: '0-35000' },
    { label: '$35,000 – $50,000', value: '35000-50000' },
    { label: '$50,000 – $70,000', value: '50000-70000' },
    { label: 'Over $70,000', value: '70000-999999' }
  ];
  selectEl.innerHTML = ranges.map(r =>
    `<option value="${r.value}">${r.label}</option>`
  ).join('');
}
