import { getRoutes, startRouter } from './router.js';

const STORAGE_THEME = 'urpg-theme';

function buildNav() {
  const nav = document.getElementById('sideNav');
  if (!nav) return;

  const frag = document.createDocumentFragment();
  for (const r of getRoutes()) {
    const a = document.createElement('a');
    a.href = '#' + r.hash;
    a.dataset.route = r.hash;
    a.textContent = r.label;
    frag.appendChild(a);
  }
  nav.appendChild(frag);
}

function setupTheme() {
  const btn = document.getElementById('themeBtn');
  const root = document.documentElement;
  const saved = localStorage.getItem(STORAGE_THEME);
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem(STORAGE_THEME, next);
  });
}

function setupMobileNav() {
  const layout = document.querySelector('.layout');
  const menuBtn = document.getElementById('menuBtn');
  const backdrop = document.getElementById('backdrop');

  function close() {
    layout?.classList.remove('side-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
    backdrop?.setAttribute('hidden', '');
  }

  menuBtn?.addEventListener('click', () => {
    const open = layout?.classList.toggle('side-open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) backdrop?.removeAttribute('hidden');
    else backdrop?.setAttribute('hidden', '');
  });

  backdrop?.addEventListener('click', close);
  document.getElementById('sideNav')?.addEventListener('click', (e) => {
    if (e.target.closest('a')) close();
  });
}

buildNav();
startRouter();
setupTheme();
setupMobileNav();