// ===== Billing switch =====
const billingButtons = document.querySelectorAll('[data-billing]');

function setBilling(mode) {
  // Each price stores both values in data-monthly and data-yearly
  document.querySelectorAll('.amount').forEach(el => el.textContent = el.dataset[mode]);
  document.querySelectorAll('.period').forEach(el => el.textContent = mode === 'yearly' ? '/year' : '/month');
  billingButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.billing === mode)));
  document.getElementById('status').textContent = `Showing ${mode} prices. All prices are fictional.`;
}

billingButtons.forEach(btn => btn.addEventListener('click', () => setBilling(btn.dataset.billing)));
setBilling('monthly'); // default

// ===== Mobile menu =====
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    toggleMenu(false);
    menuBtn.focus();
  }
});

// ===== Demo dialog for Login, Get Started and plan buttons =====
const dialog = document.getElementById('demo');
document.querySelectorAll('[data-demo]').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('demo-title').textContent = btn.dataset.demo;
  dialog.showModal();
}));
