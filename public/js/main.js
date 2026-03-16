// ── Campus Hub — main.js ──────────────────────────────────────────────────────

// ── Navbar toggle (mobile) ────────────────────────────────────────────────────
function toggleNav() {
  const links = document.getElementById('navLinks') || document.getElementById('nav-links');
  if (links) links.classList.toggle('open');
}

// ── User menu dropdown ────────────────────────────────────────────────────────
function toggleUserMenu() {
  const menu = document.getElementById('userMenu');
  if (menu) menu.classList.toggle('open');
}

// Close user menu when clicking outside
document.addEventListener('click', function (e) {
  const menu = document.getElementById('userMenu');
  if (menu && !menu.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ── Auto-dismiss flash alerts ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(function (alert) {
    setTimeout(function () {
      alert.style.transition = 'opacity .4s ease';
      alert.style.opacity = '0';
      setTimeout(function () { alert.remove(); }, 400);
    }, 4000);
  });
});

// ── File input label ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const fileInputs = document.querySelectorAll('input[type="file"]');
  fileInputs.forEach(function (input) {
    input.addEventListener('change', function () {
      const file = this.files[0];
      if (!file) return;
      const sizeKB = file.size / 1024;
      const sizeStr = sizeKB > 1024
        ? (sizeKB / 1024).toFixed(1) + ' MB'
        : sizeKB.toFixed(0) + ' KB';
      const hint = this.parentElement.querySelector('.form-hint');
      if (hint) {
        hint.textContent = '📄 Fichier sélectionné: ' + file.name + ' (' + sizeStr + ')';
        hint.style.color = 'var(--success)';
      }
    });
  });
});

// ── Confirm delete forms ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  // Already handled inline with onsubmit on each form,
  // but this is a fallback for any form with data-confirm
  document.querySelectorAll('form[data-confirm]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!confirm(form.dataset.confirm)) {
        e.preventDefault();
      }
    });
  });
});

// ── Active nav link highlight ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href !== '/' && path.startsWith(href)) {
      link.classList.add('active');
    }
  });
});

// ── Smooth scroll for anchor links ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── Image preview for avatar upload ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const avatarInput = document.getElementById('avatarInput');
  const avatarPreview = document.getElementById('avatarPreview');
  if (avatarInput && avatarPreview) {
    avatarInput.addEventListener('change', function () {
      const file = this.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          avatarPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }
});

// ── Price formatter ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.price-format').forEach(function (el) {
    const val = parseFloat(el.textContent);
    if (!isNaN(val)) {
      el.textContent = val.toLocaleString('fr-MA') + ' DH';
    }
  });
});
