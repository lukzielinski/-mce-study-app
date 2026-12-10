// Zakładka Gry: trzy gry z treści egzaminu, bez osobnych danych.
// - Dopasuj pary: pojęcie ↔ opis (tabele z lekcji + pytania typu match)
// - Błyskawica: 60 s Prawda/Fałsz (komórki tabel z lekcji + pytania True/False)
// - Przetrwanie: pytania egzaminacyjne z 3 życiami (zapisuje wynik w powtórkach SRS)
import * as store from './storage.js';
import { addXP, touchStreak, addHistory, currentStreak } from './game.js';
import { record } from './srs.js';
import { prepare, isCorrect, needed, answerText } from './quiz.js';
import { esc, inline, shuffle, formatDuration, vibrate } from './ui.js';

const PAIRS_ROUNDS = 5;
const PAIRS_MAX = 6;
const BLITZ_MS = 60000;
const BLITZ_PENALTY_MS = 3000;
const SURVIVAL_LIVES = 3;

const GAMES = {
  pairs: { icon: '🧩', name: 'Dopasuj pary', unit: 'pkt' },
  blitz: { icon: '⚡', name: 'Błyskawica', unit: 'pkt' },
  survival: { icon: '🔥', name: 'Przetrwanie', unit: 'pyt.' },
};

let section = 'all';

// ---------- treść gier ----------

const clean = (s) => String(s ?? '').trim();
const isVsTable = (t) => t.headers.some((h) => /^vs\b/i.test(clean(h)));

function tables(D, sec) {
  const out = [];
  for (const l of D.lessons) {
    if (sec !== 'all' && l.section !== sec) continue;
    for (const c of l.cards) {
      if (c.type === 'table' && c.headers?.length >= 2 && c.rows?.length >= 2 && !isVsTable(c)) out.push({ ...c, section: l.section, lesson: l.title });
    }
  }
  return out;
}

function unique(arr) {
  return new Set(arr).size === arr.length;
}

// Zestawy par: każdy zestaw to jeden spójny temat (jedna tabela albo jedno pytanie match).
function pairSets(D, sec) {
  const sets = [];
  for (const t of tables(D, sec)) {
    if (!clean(t.headers[0])) continue; // tabele porównawcze (pusty pierwszy nagłówek) nie mają par pojęcie → opis
    const rows = t.rows.filter((r) => clean(r[0]) && clean(r[1]));
    if (rows.length < 3 || !unique(rows.map((r) => clean(r[0]))) || !unique(rows.map((r) => clean(r[1])))) continue;
    sets.push({ title: t.title, hint: `${clean(t.headers[0])} → ${clean(t.headers[1])}`, source: t.source, pairs: rows.map((r) => ({ a: r[0], b: r[1] })) });
  }
  for (const q of D.questions) {
    if (q.type !== 'match' || (sec !== 'all' && q.section !== sec)) continue;
    const right = Object.fromEntries(q.options.right.map((x) => [x.id, x.text]));
    const pairs = q.options.left.map((l) => ({ a: l.text, b: right[q.correct[l.id]] })).filter((p) => p.b);
    if (pairs.length >= 3) sets.push({ title: q.question, hint: q.explanation, source: q.source, pairs });
  }
  return sets;
}

// Twierdzenia do Błyskawicy. Komórka tabeli (wiersz × kolumna) jest prawdziwa;
// fałszywa wersja bierze wartość z innego wiersza tej samej kolumny.
function blitzCells(D, sec) {
  const cells = [];
  for (const t of tables(D, sec)) {
    const compare = !clean(t.headers[0]);
    for (let c = 1; c < t.headers.length; c++) {
      if (!clean(t.headers[c])) continue;
      const col = t.rows.filter((r) => clean(r[0]) && clean(r[c]));
      for (const r of col) {
        const others = [...new Set(col.map((x) => clean(x[c])).filter((v) => v.toLowerCase() !== clean(r[c]).toLowerCase()))];
        if (!others.length) continue;
        cells.push({
          kicker: t.title,
          term: compare ? t.headers[c] : r[0],
          label: compare ? r[0] : t.headers[c],
          value: r[c],
          others,
          source: t.source,
        });
      }
    }
  }
  return cells;
}

function tfQuestions(D, sec) {
  return [...D.questions, ...D.exam].filter((q) => q.type === 'truefalse' && (sec === 'all' || q.section === sec));
}

function blitzDeck(D, sec) {
  const items = blitzCells(D, sec).map((c) => {
    const truth = Math.random() < 0.5;
    return { ...c, truth, shown: truth ? c.value : shuffle(c.others)[0] };
  });
  for (const q of tfQuestions(D, sec)) {
    items.push({ kicker: 'True or False', question: q.question, truth: q.correct === 'T', expl: q.explanation, source: q.source, qid: q.id });
  }
  return shuffle(items);
}

function survivalPool(D, sec) {
  const base = D.exam.length ? D.exam : D.questions;
  return base.filter((q) => q.type !== 'match' && (sec === 'all' || q.section === sec));
}

// ---------- rekordy i XP ----------

function games() {
  const s = store.get();
  if (!s.games || typeof s.games !== 'object') s.games = {};
  s.games.best ||= {};
  s.games.plays ||= {};
  return s.games;
}

function bestKey(game) {
  return section === 'all' ? game : `${game}:${section}`;
}

function finishGame(game, { score, correct, total, xp, ms }) {
  const g = games();
  const key = bestKey(game);
  const prev = g.best[key] || 0;
  const isRecord = score > prev;
  if (isRecord) g.best[key] = score;
  g.plays[game] = (g.plays[game] || 0) + 1;
  store.save();
  addXP(xp);
  const streakUp = total > 0 ? touchStreak() : false;
  addHistory({ mode: `game-${game}`, at: Date.now(), percent: total ? Math.round((correct / total) * 100) : 0, total, correct, xp, ms, score });
  return { isRecord, prev, streakUp };
}

// ---------- ekran zakładki ----------

export function renderGames(ctx) {
  const { D, view } = ctx;
  if (section !== 'all' && !D.sectionById[section]) section = 'all';
  const sets = pairSets(D, section);
  const cells = blitzCells(D, section).length + tfQuestions(D, section).length;
  const pool = survivalPool(D, section);
  const g = games();
  const best = (k) => g.best[bestKey(k)] || 0;

  const secs = D.sections.filter((s) => pairSets(D, s.id).length || blitzCells(D, s.id).length || survivalPool(D, s.id).length);
  let html = ctx.statusBar() + '<h1 class="page-title">Gry</h1>';
  html += `<p class="muted-text">Pojęcia i pytania z egzaminu w formie gier. Wybierz dział albo graj ze wszystkiego. Rekordy są liczone osobno dla każdego działu.</p>
    <div class="chips game-chips" role="radiogroup">
      <button class="chip ${section === 'all' ? 'on' : ''}" role="radio" aria-checked="${section === 'all'}" data-gsec="all">🎲 Wszystko</button>
      ${secs.map((s) => `<button class="chip ${section === s.id ? 'on' : ''}" role="radio" aria-checked="${section === s.id}" data-gsec="${esc(s.id)}">${s.icon || ''} ${esc(s.name)}</button>`).join('')}
    </div>`;

  const card = (key, desc, count, ok, btn) => `<section class="mode-card game-card game-${key}">
      <div class="mode-head"><span class="mode-emoji">${GAMES[key].icon}</span><div><h2>${GAMES[key].name}</h2><p>${desc}</p></div></div>
      <div class="game-meta"><span>🏆 Rekord: <strong>${best(key)}</strong> ${GAMES[key].unit}</span><span>${count}</span></div>
      <button class="btn btn-primary btn-block" data-game="${key}" ${ok ? '' : 'disabled'}>${btn}</button>
    </section>`;

  html += card('pairs',
    `${PAIRS_ROUNDS} rund. Łącz pojęcie z opisem: tapnij pojęcie po lewej, potem pasujący opis po prawej. Pomyłka kosztuje punkty, szybkość daje bonus.`,
    `${sets.length} zestawów`, sets.length > 0, 'Graj');
  html += card('blitz',
    `60 sekund. Pokazuje pojęcie i opis, a Ty mówisz, czy to prawda. Seria poprawnych podbija mnożnik do ×4, błąd zabiera 3 s i pokazuje poprawną wersję. Klawiatura: ← fałsz, → prawda.`,
    `${cells} twierdzeń`, cells >= 5, 'Start');
  html += card('survival',
    `Pytania z puli egzaminacyjnej, aż stracisz ${SURVIVAL_LIVES} życia. Po każdej odpowiedzi od razu widzisz poprawną odpowiedź i wyjaśnienie. Wyniki trafiają do Powtórek.`,
    `${pool.length} pytań`, pool.length > 0, 'Start');

  view.innerHTML = html;
  view.querySelectorAll('[data-gsec]').forEach((b) => b.addEventListener('click', () => {
    section = b.dataset.gsec;
    renderGames(ctx);
  }));
  view.querySelector('[data-game="pairs"]').addEventListener('click', () => startPairs(ctx));
  view.querySelector('[data-game="blitz"]').addEventListener('click', () => startBlitz(ctx));
  view.querySelector('[data-game="survival"]').addEventListener('click', () => startSurvival(ctx));
}

// ---------- wspólne elementy ekranu gry ----------

function gameShell(root, game, statsHTML) {
  root.innerHTML = `
    <div class="game">
      <header class="session-top">
        <button class="icon-btn" data-act="close" aria-label="Zamknij">✕</button>
        <div class="game-title">${GAMES[game].icon} ${GAMES[game].name}</div>
        <div class="game-stats">${statsHTML}</div>
      </header>
      <main class="game-body"></main>
    </div>`;
  return { body: root.querySelector('.game-body'), stats: root.querySelector('.game-stats') };
}

function bindClose(root, ctx, sess, started) {
  root.querySelector('[data-act="close"]').addEventListener('click', () => {
    if (!started() || confirm('Przerwać grę? Wynik nie zostanie zapisany.')) {
      sess.stop();
      ctx.closeOverlay();
    }
  });
}

function makeSession(ctx) {
  const timers = new Set();
  const keyHandlers = new Set();
  const sess = {
    stopped: false,
    every(fn, ms) { const id = setInterval(fn, ms); timers.add(id); return id; },
    later(fn, ms) { const id = setTimeout(() => { timers.delete(id); if (!sess.stopped) fn(); }, ms); timers.add(id); return id; },
    clear(id) { clearInterval(id); clearTimeout(id); timers.delete(id); },
    onKey(fn) { keyHandlers.add(fn); document.addEventListener('keydown', fn); },
    stop() {
      sess.stopped = true;
      timers.forEach((id) => { clearInterval(id); clearTimeout(id); });
      timers.clear();
      keyHandlers.forEach((fn) => document.removeEventListener('keydown', fn));
      keyHandlers.clear();
    },
  };
  ctx.setSession(sess);
  return sess;
}

function gameSummary(root, ctx, game, o) {
  const { isRecord, prev, streakUp } = o.result;
  root.innerHTML = `
    <div class="summary pop-in">
      <div class="summary-emoji">${isRecord ? '🏆' : o.emoji}</div>
      <h1 class="summary-title">${isRecord ? 'Nowy rekord!' : esc(o.title)}</h1>
      <p class="summary-sub">${esc(o.subtitle)}${isRecord && prev ? ` · poprzedni: ${prev}` : ''}</p>
      <div class="stat-row">${o.stats.map(([label, value, cls]) => `<div class="stat-tile ${cls || ''}"><div class="stat-label">${label}</div><div class="stat-value">${value}</div></div>`).join('')}</div>
      ${streakUp ? `<div class="streak-up">🔥 Streak: ${currentStreak().count} ${currentStreak().count === 1 ? 'dzień' : 'dni'}!</div>` : ''}
      ${o.extra || ''}
      <div class="summary-actions">
        <button class="btn btn-primary btn-block" data-act="again">Zagraj jeszcze raz</button>
        <button class="btn btn-ghost btn-block" data-act="done">Gotowe</button>
      </div>
    </div>`;
  root.scrollTop = 0;
  root.querySelector('[data-act="again"]').addEventListener('click', o.again);
  root.querySelector('[data-act="done"]').addEventListener('click', () => ctx.closeOverlay());
}

// ---------- 🧩 DOPASUJ PARY ----------

function startPairs(ctx) {
  const root = ctx.openOverlay();
  const sess = makeSession(ctx);
  const rounds = shuffle(pairSets(ctx.D, section)).slice(0, PAIRS_ROUNDS);
  const startedAt = Date.now();
  let r = 0;
  let score = 0;
  let mistakes = 0;
  let matched = 0;
  let combo = 0;
  let any = false;
  const missed = new Map(); // a -> pair (pomylone pary do przeglądu)

  const { body, stats } = gameShell(root, 'pairs', '');
  bindClose(root, ctx, sess, () => any);
  const drawStats = () => {
    stats.innerHTML = `<span>⏱ ${formatDuration(Date.now() - startedAt)}</span><span class="g-score">⭐ ${score}</span>`;
  };
  sess.every(drawStats, 1000);
  drawStats();

  function round() {
    const set = rounds[r];
    const pairs = shuffle(set.pairs).slice(0, PAIRS_MAX).map((p, i) => ({ ...p, i }));
    const right = shuffle(pairs);
    let sel = null;
    let left = pairs.length;
    const roundStart = Date.now();
    body.innerHTML = `
      <div class="pairs-head pop-in">
        <div class="pairs-round">Runda ${r + 1}/${rounds.length}</div>
        <div class="pairs-title">${inline(set.title)}</div>
        <div class="pairs-hint">${set.hint && set.hint.length < 70 ? inline(set.hint) : ''}</div>
      </div>
      <div class="pairs-board">
        <div class="pairs-col">${pairs.map((p) => `<button class="pair-tile term" data-side="a" data-i="${p.i}">${inline(p.a)}</button>`).join('')}</div>
        <div class="pairs-col">${right.map((p) => `<button class="pair-tile def" data-side="b" data-i="${p.i}">${inline(p.b)}</button>`).join('')}</div>
      </div>
      <div class="fb-source">📄 ${esc(set.source)}</div>`;

    body.querySelectorAll('.pair-tile').forEach((btn) => btn.addEventListener('click', () => {
      if (btn.disabled || sess.stopped) return;
      if (!sel || sel.dataset.side === btn.dataset.side) {
        sel?.classList.remove('selected');
        sel = sel === btn ? null : btn;
        sel?.classList.add('selected');
        return;
      }
      any = true;
      const a = sel;
      sel = null;
      a.classList.remove('selected');
      if (a.dataset.i === btn.dataset.i) {
        combo += 1;
        matched += 1;
        left -= 1;
        score += 10 + Math.min(combo - 1, 5) * 2;
        [a, btn].forEach((x) => { x.disabled = true; x.classList.add('matched'); });
        vibrate(15);
        drawStats();
        if (!left) {
          const secs = (Date.now() - roundStart) / 1000;
          const bonus = Math.max(0, Math.round(pairs.length * 6 - secs)); // bonus za szybkość
          score += bonus;
          drawStats();
          body.insertAdjacentHTML('beforeend', `<div class="round-done pop-in">✅ Runda zaliczona${bonus ? ` · bonus za czas +${bonus}` : ''}</div>`);
          sess.later(() => { r += 1; if (r < rounds.length) round(); else end(); }, 900);
        }
      } else {
        combo = 0;
        mistakes += 1;
        score = Math.max(0, score - 5);
        const p = pairs[Number(a.dataset.side === 'a' ? a.dataset.i : btn.dataset.i)];
        missed.set(p.a, p);
        [a, btn].forEach((x) => { x.classList.add('wrong', 'shake'); sess.later(() => x.classList.remove('wrong', 'shake'), 450); });
        vibrate([30, 40, 30]);
        drawStats();
      }
    }));
  }

  function end() {
    sess.stop();
    const ms = Date.now() - startedAt;
    const total = matched + mistakes;
    const result = finishGame('pairs', { score, correct: matched, total, xp: matched * 2, ms });
    const list = [...missed.values()];
    gameSummary(root, ctx, 'pairs', {
      result,
      emoji: mistakes === 0 ? '🎯' : '🧩',
      title: mistakes === 0 ? 'Bez ani jednej pomyłki!' : 'Koniec gry',
      subtitle: `${matched} par · ${mistakes} ${mistakes === 1 ? 'pomyłka' : 'pomyłek'}`,
      stats: [['Punkty', score, 'xp'], ['XP', `+${matched * 2}`, 'acc'], ['Czas', formatDuration(ms), 'time']],
      extra: list.length ? `<details class="review" open><summary>Pary, przy których była pomyłka (${list.length})</summary>
        ${list.map((p) => `<div class="review-item"><div class="review-row ok"><span>${inline(p.a)}</span> → ${inline(p.b)}</div></div>`).join('')}</details>` : '',
      again: () => startPairs(ctx),
    });
  }

  round();
}

// ---------- ⚡ BŁYSKAWICA ----------

function startBlitz(ctx) {
  const root = ctx.openOverlay();
  const sess = makeSession(ctx);
  const deck = blitzDeck(ctx.D, section);
  let idx = 0;
  let left = BLITZ_MS;
  let running = false;
  let last = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let correct = 0;
  let answered = 0;
  let locked = false;
  const wrong = [];

  const { body, stats } = gameShell(root, 'blitz', '');
  bindClose(root, ctx, sess, () => answered > 0);
  const mult = () => Math.min(4, 1 + Math.floor(streak / 5));
  const drawStats = () => {
    stats.innerHTML = `<span class="g-time ${left < 10000 ? 'warn' : ''}">⏱ ${Math.ceil(left / 1000)}s</span><span class="g-score">⭐ ${score}</span>`;
    const bar = body.querySelector('.blitz-timebar > div');
    if (bar) bar.style.width = `${(left / BLITZ_MS) * 100}%`;
  };

  sess.every(() => {
    if (!running) return;
    const now = Date.now();
    left -= now - last;
    last = now;
    if (left <= 0) { left = 0; end(); return; }
    drawStats();
  }, 100);

  const resume = () => { running = true; last = Date.now(); };
  const pause = () => { running = false; };

  function statement(it) {
    if (it.question) return `<div class="blitz-q">${inline(it.question)}</div>`;
    return `<div class="blitz-term">${inline(it.term)}</div>
      <div class="blitz-label">${inline(it.label)}</div>
      <div class="blitz-value">${inline(it.shown)}</div>`;
  }

  function show() {
    if (idx >= deck.length) { end(); return; }
    const it = deck[idx];
    locked = false;
    body.innerHTML = `
      <div class="blitz-timebar"><div></div></div>
      <div class="blitz-mult ${mult() > 1 ? 'on' : ''}">${mult() > 1 ? `🔥 ×${mult()}` : `seria: ${streak}`}</div>
      <div class="blitz-card pop-in">
        <div class="blitz-kicker">${inline(it.kicker)}</div>
        ${statement(it)}
      </div>
      <div class="blitz-fix"></div>
      <div class="blitz-btns">
        <button class="btn blitz-no" data-v="0">✗ Fałsz</button>
        <button class="btn blitz-yes" data-v="1">✓ Prawda</button>
      </div>`;
    body.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => answer(b.dataset.v === '1')));
    drawStats();
  }

  function answer(v) {
    if (locked || sess.stopped) return;
    locked = true;
    const it = deck[idx];
    const ok = v === it.truth;
    answered += 1;
    if (it.qid) record(it.qid, ok);
    const card = body.querySelector('.blitz-card');
    if (ok) {
      correct += 1;
      score += 10 * mult();
      streak += 1;
      bestStreak = Math.max(bestStreak, streak);
      card.classList.add('ok');
      vibrate(15);
      drawStats();
      sess.later(() => { idx += 1; show(); }, 280);
      return;
    }
    streak = 0;
    left = Math.max(0, left - BLITZ_PENALTY_MS);
    wrong.push(it);
    pause();
    card.classList.add('bad', 'shake');
    vibrate([30, 40, 30]);
    const fix = body.querySelector('.blitz-fix');
    fix.innerHTML = `<div class="blitz-fix-in pop-in">
      <b>${it.truth ? 'To była PRAWDA.' : 'To był FAŁSZ.'}</b> −3 s
      ${it.question ? `<p>${inline(it.expl)}</p>` : `<p>Poprawnie: <strong>${inline(it.term)}</strong> · ${inline(it.label)} → ${inline(it.value)}</p>`}
      <button class="btn btn-primary btn-block" data-act="next">Dalej (Enter)</button></div>`;
    body.querySelector('.blitz-btns').hidden = true;
    drawStats();
    fix.querySelector('[data-act="next"]').addEventListener('click', next);
    if (left <= 0) fix.querySelector('[data-act="next"]').textContent = 'Koniec czasu – wynik';
  }

  function next() {
    if (left <= 0) { end(); return; }
    idx += 1;
    resume();
    show();
  }

  sess.onKey((e) => {
    if (e.key === 'ArrowLeft') answer(false);
    else if (e.key === 'ArrowRight') answer(true);
    else if (e.key === 'Enter' && body.querySelector('[data-act="next"]')) { e.preventDefault(); next(); }
  });

  function end() {
    if (sess.stopped) return;
    sess.stop();
    const ms = BLITZ_MS;
    const xp = correct;
    const result = finishGame('blitz', { score, correct, total: answered, xp, ms });
    gameSummary(root, ctx, 'blitz', {
      result,
      emoji: '⚡',
      title: 'Czas minął!',
      subtitle: `${correct} z ${answered} poprawnie · najdłuższa seria: ${bestStreak}`,
      stats: [['Punkty', score, 'xp'], ['Trafność', `${answered ? Math.round((correct / answered) * 100) : 0}%`, 'acc'], ['XP', `+${xp}`, 'time']],
      extra: wrong.length ? `<details class="review" open><summary>Pomyłki do zapamiętania (${wrong.length})</summary>
        ${wrong.map((it) => `<div class="review-item">
          ${it.question
            ? `<div class="review-q">${inline(it.question)}</div><div class="review-row ok"><span>Poprawna:</span> ${it.truth ? 'True' : 'False'}</div><div class="review-expl">${inline(it.expl)}</div>`
            : `<div class="review-q">${inline(it.kicker)}</div>${it.truth ? '' : `<div class="review-row bad"><span>Fałsz:</span> ${inline(it.term)} · ${inline(it.label)} → ${inline(it.shown)}</div>`}
               <div class="review-row ok"><span>Prawda:</span> ${inline(it.term)} · ${inline(it.label)} → ${inline(it.value)}</div>`}
          <div class="fb-source">📄 ${esc(it.source)}</div></div>`).join('')}</details>` : '',
      again: () => startBlitz(ctx),
    });
  }

  show();
  resume();
}

// ---------- 🔥 PRZETRWANIE ----------

function startSurvival(ctx) {
  const root = ctx.openOverlay();
  const sess = makeSession(ctx);
  const deck = shuffle(survivalPool(ctx.D, section)).map(prepare);
  const startedAt = Date.now();
  let idx = 0;
  let lives = SURVIVAL_LIVES;
  let correct = 0;
  let streak = 0;
  let bestStreak = 0;
  const wrong = [];

  const { body, stats } = gameShell(root, 'survival', '');
  bindClose(root, ctx, sess, () => idx > 0);
  const drawStats = () => {
    stats.innerHTML = `<span class="g-lives">${'❤️'.repeat(lives)}${'🖤'.repeat(SURVIVAL_LIVES - lives)}</span><span class="g-score">✅ ${correct}</span>`;
  };

  function show() {
    if (idx >= deck.length || lives <= 0) { end(); return; }
    const q = deck[idx];
    const n = needed(q);
    let sel = [];
    let done = false;
    drawStats();
    body.innerHTML = `
      <div class="surv-top"><span>Pytanie ${idx + 1}</span>${streak >= 3 ? `<span class="surv-streak">🔥 seria ${streak}</span>` : ''}</div>
      <div class="q-text pop-in">${inline(q.question)}</div>
      ${q.type === 'multi' ? `<div class="surv-badge">Wybierz ${n}</div>` : ''}
      <div class="options ${q.type === 'truefalse' ? 'options-tf' : ''}">
        ${q.opts.map((o, i) => `<button class="option" data-id="${esc(o.id)}">${q.type === 'truefalse' ? '' : `<span class="opt-key">${'ABCDEFGH'[i]}</span>`}<span>${inline(o.text)}</span></button>`).join('')}
      </div>
      <div class="surv-after"></div>`;
    const btns = [...body.querySelectorAll('.option')];
    const after = body.querySelector('.surv-after');

    const judge = () => {
      done = true;
      const given = q.type === 'multi' ? sel : sel[0];
      const ok = isCorrect(q, given);
      record(q.id, ok);
      const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
      btns.forEach((b) => {
        b.disabled = true;
        if (corr.includes(b.dataset.id)) b.classList.add('correct');
        else if (sel.includes(b.dataset.id)) b.classList.add('wrong');
      });
      if (ok) {
        correct += 1;
        streak += 1;
        bestStreak = Math.max(bestStreak, streak);
        vibrate(15);
      } else {
        lives -= 1;
        streak = 0;
        wrong.push({ q, given });
        vibrate([30, 40, 30]);
        root.querySelector('.game-stats').classList.add('shake');
        sess.later(() => root.querySelector('.game-stats')?.classList.remove('shake'), 400);
      }
      drawStats();
      after.innerHTML = `<div class="surv-fb ${ok ? 'ok' : 'bad'} pop-in">
        <div class="fb-title">${ok ? '✅ Dobrze!' : lives > 0 ? `❌ Źle · zostały ${lives} ${lives === 1 ? 'życie' : 'życia'}` : '💀 Koniec żyć'}</div>
        ${ok ? '' : `<div class="review-row ok"><span>Poprawna:</span> ${inline(answerText(q, q.correct))}</div>`}
        <div class="review-expl">${inline(q.explanation)}</div>
        <button class="btn btn-primary btn-block" data-act="next">${lives > 0 ? 'Dalej (Enter)' : 'Zobacz wynik'}</button></div>`;
      after.querySelector('[data-act="next"]').addEventListener('click', next);
      after.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    btns.forEach((b) => b.addEventListener('click', () => {
      if (done) return;
      const id = b.dataset.id;
      if (q.type !== 'multi') { sel = [id]; b.classList.add('selected'); judge(); return; }
      sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
      b.classList.toggle('selected', sel.includes(id));
      if (sel.length === n) judge();
    }));
  }

  function next() {
    idx += 1;
    root.scrollTop = 0;
    show();
  }

  sess.onKey((e) => {
    if (e.key === 'Enter' && body.querySelector('[data-act="next"]')) { e.preventDefault(); next(); return; }
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    const i = 'ABCDEFGH'.indexOf(e.key.toUpperCase());
    const opts = body.querySelectorAll('.option');
    if (i >= 0 && i < opts.length && !opts[i].disabled) opts[i].click();
  });

  function end() {
    if (sess.stopped) return;
    sess.stop();
    const ms = Date.now() - startedAt;
    const total = correct + wrong.length;
    const xp = correct * 5;
    const result = finishGame('survival', { score: correct, correct, total, xp, ms });
    const all = idx >= deck.length && lives > 0;
    gameSummary(root, ctx, 'survival', {
      result,
      emoji: all ? '👑' : '🔥',
      title: all ? 'Przetrwałeś całą pulę!' : `Przetrwałeś ${correct} ${correct === 1 ? 'pytanie' : 'pytań'}`,
      subtitle: `najdłuższa seria: ${bestStreak} · ${total} odpowiedzi`,
      stats: [['Wynik', correct, 'xp'], ['XP', `+${xp}`, 'acc'], ['Czas', formatDuration(ms), 'time']],
      extra: wrong.length ? `<details class="review" open><summary>Pytania, które zabrały życie (${wrong.length})</summary>
        ${wrong.map(({ q, given }) => `<div class="review-item">
          <div class="review-q">${inline(q.question)}</div>
          <div class="review-row bad"><span>Twoja:</span> ${inline(answerText(q, given))}</div>
          <div class="review-row ok"><span>Poprawna:</span> ${inline(answerText(q, q.correct))}</div>
          <div class="review-expl">${inline(q.explanation)}</div>
          <div class="fb-source">📄 ${esc(q.source)}</div></div>`).join('')}</details>` : '',
      again: () => startSurvival(ctx),
    });
  }

  show();
}
