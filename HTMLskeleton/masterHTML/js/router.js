const routes = [
  { id: 'inicio', label: 'Inicio', hash: 'inicio' },
  { id: 'personajes', label: 'Personajes', hash: 'personajes' },
  { id: 'sistemas', label: 'Sistemas', hash: 'sistemas' },
  { id: 'editor', label: 'Editor de reglas', hash: 'editor' },
  { id: 'exportar', label: 'Generar hoja', hash: 'exportar' },
  { id: 'ajustes', label: 'Ajustes', hash: 'ajustes' },
];

const defaultHash = 'inicio';

function readHash() {
  const raw = (location.hash || '').replace(/^#/, '').trim();
  return routes.some((r) => r.hash === raw) ? raw : defaultHash;
}

export function getRoutes() {
  return routes;
}

export function currentRoute() {
  return routes.find((r) => r.hash === readHash()) || routes[0];
}

export function navigate(hash) {
  const next = routes.some((r) => r.hash === hash) ? hash : defaultHash;
  if (readHash() !== next) location.hash = next;
  else applyRoute(next);
}

function applyRoute(hash) {
  for (const section of document.querySelectorAll('.view[data-route]')) {
    const on = section.dataset.route === hash;
    section.hidden = !on;
  }

  for (const link of document.querySelectorAll('.side-nav a[data-route]')) {
    link.classList.toggle('active', link.dataset.route === hash);
  }

  const route = routes.find((r) => r.hash === hash);
  const titleEl = document.getElementById('topTitle');
  if (titleEl && route) titleEl.textContent = route.label;

  document.dispatchEvent(new CustomEvent('urpg:route', { detail: { hash } }));
}

export function startRouter() {
  window.addEventListener('hashchange', () => applyRoute(readHash()));
  if (!location.hash) location.replace('#' + defaultHash);
  applyRoute(readHash());
}