// Mój test: własna lista pytań dodawanych przyciskiem „Do testu” (sesje, listy z odpowiedziami, omówienie błędów).
import { get, save } from './storage.js';
import { esc } from './ui.js';

function list() {
  const s = get();
  if (!s.myTest || typeof s.myTest !== 'object') s.myTest = {};
  return s.myTest;
}

export const has = (id) => !!list()[id];

// W kolejności dodania.
export function ids(validIds) {
  return Object.entries(list()).filter(([id]) => validIds.has(id)).sort((a, b) => a[1] - b[1]).map(([id]) => id);
}

export function toggle(id) {
  const l = list();
  if (l[id]) delete l[id];
  else l[id] = Date.now();
  save();
  return !!l[id];
}

export function clear() {
  get().myTest = {};
  save();
}

const label = (on) => (on ? '✓ W teście' : '＋ Do testu');

export function testButton(id) {
  const on = has(id);
  return `<button type="button" class="test-btn ${on ? 'on' : ''}" data-mytest="${esc(id)}" aria-pressed="${on}" title="Dodaj do Mojego testu lub usuń">${label(on)}</button>`;
}

// Jeden nasłuch dla wszystkich przycisków, także tych dorysowanych później.
export function bindTestButtons() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mytest]');
    if (!b) return;
    const on = toggle(b.dataset.mytest);
    document.querySelectorAll('[data-mytest]').forEach((x) => {
      if (x.dataset.mytest !== b.dataset.mytest) return;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', String(on));
      x.textContent = label(on);
    });
  });
}
