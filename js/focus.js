// Sprint do egzaminu: pomija to, co umiesz, i wraca do tego, co sprawia problem.
// Stan pytania:
//  - 'new'   – jeszcze niesprawdzone,
//  - 'hard'  – był błąd albo strzał; do zaliczenia potrzeba HARD_STREAK dobrych odpowiedzi z rzędu,
//  - 'known' – umiesz, nie pojawia się w seriach (chyba że pomylisz je gdziekolwiek w apce).
import { get, save } from './storage.js';

export const FOCUS_SIZE = 10;
export const HARD_STREAK = 2;
const MAX_HARD = 6; // tyle trudnych w serii, reszta to nowe
const KNOWN_BOX = 3; // od tego pudełka Leitnera pytanie uznajemy na starcie za umiane

function entries() {
  const s = get();
  if (!s.focus || typeof s.focus !== 'object') s.focus = {};
  return s.focus;
}

export function status(id) {
  const s = get();
  const e = entries()[id];
  if (s.mistakes[id]) return 'hard';
  if (e) return e.known ? 'known' : 'hard';
  return (s.srs[id]?.box || 0) >= KNOWN_BOX ? 'known' : 'new';
}

function entry(id) {
  const all = entries();
  return (all[id] ||= { known: false, streak: 0, wrong: get().srs[id]?.wrong || 0, last: 0 });
}

// Wołać PRZED zapisem do SRS (record usuwa pytanie z „Moich błędów”).
export function answer(id, ok, now = Date.now()) {
  const st = status(id);
  const e = entry(id);
  if (!ok) {
    e.wrong += 1;
    e.streak = 0;
    e.known = false;
  } else if (st === 'hard') {
    if (e.known) e.streak = 0; // umiane, ale pomylone w innym trybie: liczymy od nowa
    e.streak += 1;
    e.known = e.streak >= HARD_STREAK;
  } else {
    e.known = true;
  }
  e.last = now;
  save();
}

export function markGuess(id) {
  Object.assign(entry(id), { known: false, streak: 0 });
  save();
}

export function markKnown(id) {
  Object.assign(entry(id), { known: true, last: Date.now() });
  save();
}

export function split(questions) {
  const out = { known: [], hard: [], new: [] };
  for (const q of questions) out[status(q.id)].push(q);
  const all = entries();
  // najczęściej mylone na początku, przy remisie dawniej widziane
  const wrong = (q) => all[q.id]?.wrong ?? get().srs[q.id]?.wrong ?? 0;
  out.hard.sort((a, b) => wrong(b) - wrong(a) || (all[a.id]?.last || 0) - (all[b.id]?.last || 0));
  return out;
}

// value: id działu -> ile wagi egzaminu przypada na jedno pytanie; nowe bierzemy od najcenniejszych.
export function pick(questions, value, size = FOCUS_SIZE) {
  const { hard, new: fresh } = split(questions);
  const byValue = fresh.slice().sort((a, b) => (value[b.section] || 0) - (value[a.section] || 0) || (a.n || 0) - (b.n || 0));
  const h = Math.min(hard.length, Math.max(MAX_HARD, size - byValue.length), size);
  return { session: [...hard.slice(0, h), ...byValue.slice(0, size - h)], reserve: byValue.slice(size - h) };
}
