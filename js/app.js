import * as store from './storage.js';
import { MAX_HEARTS } from './storage.js';
import { dueIds, boxCounts, mistakeIds, nextDue, BOX_INTERVAL_DAYS } from './srs.js';
import { hearts, addXP, touchStreak, currentStreak, addHistory, dayKey, XP_LESSON_PASS } from './game.js';
import { runSession, renderSummary, answerText } from './quiz.js';
import { esc, inline, md, shuffle, toast, formatMinutes } from './ui.js';
import { renderGames } from './games.js';
import * as focus from './focus.js';
import * as myTest from './mytest.js';

const D = {}; // dane z JSON + indeksy (aktywnego egzaminu)
let EXAMS = []; // data/exams.json
let activeExam = null;
const view = document.getElementById('view');
const overlay = document.getElementById('overlay');
const nav = document.getElementById('tabbar');
let currentTab = 'lessons';
let quickScope = null;
let secTest = null; // Test z działów: { ids: Set działów, size: liczba pytań, 0 = wszystkie }
let activeSession = null;

const REVIEW_SESSION_MAX = 20;
const MISTAKES_SESSION_MAX = 15;

// ---------- start ----------

async function loadJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

function loadError(e) {
  console.error(e);
  document.body.classList.add('picker-open');
  view.innerHTML = `<div class="empty"><div class="empty-emoji">⚠️</div>
    <h2>Nie udało się wczytać treści</h2>
    <p>${esc(e.message)}</p>
    <p>Apka musi być uruchomiona przez serwer HTTP (w folderze projektu: <code>python serve.py</code>), a nie otwarta jako plik.</p>
    ${EXAMS.length ? '<button class="btn btn-ghost btn-block" data-switch>Wybierz egzamin</button>' : ''}</div>`;
}

async function init() {
  try {
    EXAMS = (await loadJSON('data/exams.json')).exams || [];
  } catch (e) {
    loadError(e);
    return;
  }
  nav.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (b) location.hash = `#/${b.dataset.tab}`;
  });
  view.addEventListener('click', (e) => {
    if (e.target.closest('[data-switch]')) location.hash = '#/start';
  });
  myTest.bindTestButtons();
  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', () => { if (!overlay.hidden && !history.state?.overlay) closeOverlay(true); });
  setInterval(() => { if (overlay.hidden && activeExam) refreshStatus(); }, 30000);

  const saved = EXAMS.find((x) => x.id === store.getExamChoice());
  if (saved && !location.hash.startsWith('#/start')) {
    if (!(await loadExam(saved))) return;
  }
  route();
}

// Wczytuje treść egzaminu z data/<id>/ i przełącza postęp na jego klucz w localStorage.
async function loadExam(exam) {
  view.innerHTML = '<div class="empty"><div class="empty-emoji">⏳</div><p>Wczytywanie…</p></div>';
  try {
    const dir = `data/${exam.id}`;
    const [sections, lessons, questions, final] = await Promise.all([
      loadJSON(`${dir}/sections.json`),
      loadJSON(`${dir}/lessons.json`),
      loadJSON(`${dir}/questions.json`),
      loadJSON(`${dir}/exam.json`),
    ]);
    buildIndex(sections, lessons, questions, final);
  } catch (e) {
    activeExam = null;
    loadError(e);
    return false;
  }
  activeExam = exam;
  store.useKey(exam.storageKey);
  store.setExamChoice(exam.id);
  quickScope = null;
  secTest = null;
  document.title = `${exam.name} – nauka`;
  return true;
}

function buildIndex(sections, lessons, questions, exam) {
  D.config = sections;
  D.sections = sections.sections;
  D.sectionById = Object.fromEntries(D.sections.map((s) => [s.id, s]));
  D.subtopics = lessons.subtopics || [];
  D.lessons = lessons.lessons || [];
  D.lessonById = Object.fromEntries(D.lessons.map((l) => [l.id, l]));
  D.questions = questions.questions || [];
  // Final Exam: osobna pula (data/<egzamin>/exam.json). Pytania trafiają do SRS i „Moich błędów”,
  // ale nie do quizów działowych ani próbnego egzaminu.
  D.exam = exam.questions || [];
  D.examBySection = groupBy(D.exam, 'section');
  D.qById = Object.fromEntries([...D.questions, ...D.exam].map((q) => [q.id, q]));
  D.allIds = new Set([...D.questions, ...D.exam].map((q) => q.id));
  D.qBySection = groupBy(D.questions, 'section');
  D.qByTopic = groupBy(D.questions, 'topic');
  D.lessonsBySection = groupBy(D.lessons, 'section');
}

function groupBy(arr, key) {
  const out = {};
  for (const x of arr) (out[x[key]] ||= []).push(x);
  return out;
}

// ---------- routing ----------

function route() {
  const tab = (location.hash.replace(/^#\/?/, '') || 'lessons').split('/')[0];
  if (tab === 'start' || !activeExam) {
    renderPicker();
    return;
  }
  document.body.classList.remove('picker-open');
  currentTab = Object.prototype.hasOwnProperty.call(RENDER, tab) ? tab : 'lessons';
  nav.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === currentTab));
  RENDER[currentTab]();
  view.scrollTop = 0;
}

function rerender() {
  if (!activeExam || location.hash.startsWith('#/start')) return renderPicker();
  RENDER[currentTab]();
}

function openOverlay() {
  activeSession?.stop();
  activeSession = null;
  overlay.hidden = false;
  overlay.innerHTML = '';
  overlay.scrollTop = 0;
  document.body.classList.add('overlay-open');
  if (!history.state?.overlay) history.pushState({ overlay: true }, '');
  return overlay;
}

function session(cfg) {
  activeSession?.stop();
  activeSession = runSession(overlay.hidden ? openOverlay() : overlay, cfg);
  overlay.scrollTop = 0;
}

function closeOverlay(fromPop = false) {
  activeSession?.stop();
  activeSession = null;
  overlay.hidden = true;
  overlay.innerHTML = '';
  document.body.classList.remove('overlay-open');
  if (!fromPop && history.state?.overlay) history.back();
  rerender();
}

// ---------- wspólne ----------

function statusBar() {
  const s = store.get();
  const st = currentStreak();
  const h = hearts();
  return `<div class="statusbar">
    <button class="pill exam-pill" data-switch title="Zmień egzamin">${activeExam.icon} ${esc(activeExam.name)} <small>⇄</small></button>
    <span class="pill streak ${st.today ? 'on' : ''}" title="Streak">🔥 ${st.count}</span>
    <span class="pill xp" title="XP">⭐ ${s.xp}</span>
    <span class="pill hearts" title="Serduszka">❤️ ${h.count}${h.nextIn ? `<small> +1 za ${formatMinutes(h.nextIn)}</small>` : ''}</span>
  </div>`;
}

function refreshStatus() {
  const el = view.querySelector('.statusbar');
  if (el) el.outerHTML = statusBar();
  if (currentTab === 'profile') renderProfile();
}

function sectionHasContent(id) {
  return (D.lessonsBySection[id] || []).length > 0 || (D.qBySection[id] || []).length > 0;
}

function lessonUnlocked(lesson) {
  const list = D.lessonsBySection[lesson.section] || [];
  const i = list.indexOf(lesson);
  if (i <= 0) return true;
  return !!store.get().lessons[list[i - 1].id]?.done;
}

// Serduszka są tylko licznikiem — brak serduszek niczego nie blokuje.
function requireHearts() {
  return true;
}

function questionsFor(ids) {
  return ids.map((id) => D.qById[id]).filter(Boolean);
}

function finishCommon(r, extraXP = 0) {
  const total = r.xp + extraXP;
  addXP(total);
  const streakUp = r.answers.length > 0 ? touchStreak() : false;
  addHistory({ mode: r.mode, at: Date.now(), percent: r.percent, total: r.total, correct: r.correct, xp: total, ms: r.durationMs });
  return { xpTotal: total, streakUp };
}

function streakNote(streakUp) {
  return streakUp ? `<div class="streak-up">🔥 Streak: ${currentStreak().count} ${currentStreak().count === 1 ? 'dzień' : 'dni'}!</div>` : '';
}

// ---------- WYBÓR EGZAMINU ----------

function savedProgress(key) {
  try {
    const raw = localStorage.getItem(key);
    const s = raw ? JSON.parse(raw) : null;
    if (!s) return null;
    return {
      xp: s.xp || 0,
      lessons: Object.values(s.lessons || {}).filter((x) => x?.done).length,
      seen: Object.keys(s.srs || {}).length,
    };
  } catch (e) {
    return null;
  }
}

function renderPicker() {
  document.body.classList.add('picker-open');
  const cur = activeExam?.id || store.getExamChoice();
  let html = `<div class="picker">
    <div class="picker-hero"><div class="summary-emoji">🎓</div>
      <h1 class="page-title">Wybierz egzamin</h1>
      <p class="muted-text">Każdy egzamin ma osobne lekcje, quizy, powtórki i postęp. Wybór zostaje zapamiętany, a zmienisz go przyciskiem na górze ekranu.</p></div>`;
  EXAMS.forEach((x, i) => {
    const p = savedProgress(x.storageKey);
    html += `<button class="tile exam-tile ${x.id === cur ? 'current' : 'muted'}" data-exam="${esc(x.id)}">
      <span class="tile-emoji">${x.icon || '📘'}</span>
      <span class="tile-main"><span class="tile-title">${i + 1}. ${esc(x.name)}</span>
      <span class="tile-sub">${esc(x.full)}</span>
      <span class="tile-sub">${p && (p.xp || p.seen) ? `⭐ ${p.xp} XP · 📘 zaliczone lekcje: ${p.lessons} · poznane pytania: ${p.seen}` : 'Jeszcze nie zaczęte'}</span></span>
      <span class="chev">›</span>
    </button>`;
  });
  html += '</div>';
  view.innerHTML = html;
  view.scrollTop = 0;
  view.querySelectorAll('[data-exam]').forEach((b) => b.addEventListener('click', async () => {
    const exam = EXAMS.find((x) => x.id === b.dataset.exam);
    if (exam.id !== activeExam?.id && !(await loadExam(exam))) return;
    if (location.hash === '#/lessons') route();
    else location.hash = '#/lessons';
  }));
}

// ---------- LEKCJE ----------

function renderLessons() {
  const s = store.get();
  const due = dueIds(D.allIds).length;
  let html = statusBar();
  html += `<h1 class="page-title">Lekcje</h1>
    <button class="tile review-tile ${due ? '' : 'muted'}" data-go="review">
      <span class="tile-emoji">🔁</span>
      <span class="tile-main"><span class="tile-title">Powtórki na dziś: ${due}</span>
      <span class="tile-sub">${due ? 'Tapnij, żeby powtórzyć' : 'Wszystko powtórzone 👌'}</span></span>
      <span class="chev">›</span>
    </button>`;

  if (!D.lessons.length) {
    html += `<p class="muted-text">Lekcje pojawią się po dodaniu notatek do <code>notatki/${esc(activeExam.id)}</code>. Poniżej działy egzaminu i ich wagi.</p>`;
  }
  for (const sec of D.sections) {
    const lessons = D.lessonsBySection[sec.id] || [];
    if (!lessons.length) {
      html += `<section class="section soon"><div class="section-head">
        <span class="section-icon">${sec.icon || '📘'}</span>
        <div class="section-info"><div class="section-name">${esc(sec.name)}</div><div class="section-meta">${sec.weight}% egzaminu</div></div>
        <span class="soon-badge">Wkrótce</span></div></section>`;
      continue;
    }
    const done = lessons.filter((l) => s.lessons[l.id]?.done).length;
    html += `<section class="section"><div class="section-head">
      <span class="section-icon">${sec.icon || '📘'}</span>
      <div class="section-info"><div class="section-name">${esc(sec.name)}</div>
      <div class="section-meta">${sec.weight}% egzaminu · ${done}/${lessons.length} lekcji</div>
      <div class="mini-progress"><div style="width:${(done / lessons.length) * 100}%"></div></div></div></div>`;
    const subs = D.subtopics.filter((st) => st.section === sec.id);
    const groups = subs.length ? subs.map((st) => ({ st, items: lessons.filter((l) => l.subtopic === st.id) })) : [{ st: null, items: lessons }];
    for (const g of groups) {
      if (!g.items.length) continue;
      if (g.st) html += `<h3 class="subtopic">${esc(g.st.name)}</h3>`;
      html += '<div class="path">';
      g.items.forEach((l, i) => {
        const prog = s.lessons[l.id];
        const unlocked = lessonUnlocked(l);
        const state = prog?.done ? 'done' : unlocked ? 'open' : 'locked';
        html += `<button class="lesson-node ${state} ${i % 2 ? 'alt' : ''}" data-lesson="${esc(l.id)}">
          <span class="node-circle">${state === 'done' ? '✓' : state === 'locked' ? '🔒' : (l.icon || '📘')}</span>
          <span class="node-label"><span class="node-title">${esc(l.title)}</span>
          <span class="node-sub">${state === 'done' ? `Zaliczona · najlepszy wynik ${prog.best}%` : state === 'locked' ? 'Zalicz poprzednią lekcję' : `${l.cards.length} kart · ${l.checks.length} pytania`}</span></span>
        </button>`;
      });
      html += '</div>';
    }
    html += '</section>';
  }
  view.innerHTML = html;
  view.querySelector('[data-go="review"]').addEventListener('click', () => (location.hash = '#/review'));
  view.querySelectorAll('[data-lesson]').forEach((b) => b.addEventListener('click', () => {
    const l = D.lessonById[b.dataset.lesson];
    if (!lessonUnlocked(l)) return toast('🔒 Najpierw zalicz poprzednią lekcję (min. ' + D.config.lessonPassPercent + '%).');
    openLesson(l);
  }));
}

function renderCard(c) {
  const src = `<div class="card-source">📄 ${esc(c.source)}</div>`;
  switch (c.type) {
    case 'explain':
      return `<div class="card card-explain"><div class="card-kicker">💡 Wyjaśnienie</div><h2>${inline(c.title)}</h2>${md(c.body)}${src}</div>`;
    case 'steps':
      return `<div class="card card-steps"><div class="card-kicker">🪜 Krok po kroku</div><h2>${inline(c.title)}</h2>
        <ol>${c.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>${src}</div>`;
    case 'table':
      return `<div class="card card-table"><div class="card-kicker">📊 Porównanie</div><h2>${inline(c.title)}</h2>
        <div class="table-wrap"><table><thead><tr>${c.headers.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead>
        <tbody>${c.rows.map((r) => `<tr>${r.map((x, i) => `<${i === 0 ? 'th scope="row"' : 'td'}>${inline(x)}</${i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>${src}</div>`;
    case 'trap':
      return `<div class="card card-trap"><div class="card-kicker">🎯 Pułapka egzaminacyjna</div>${c.title ? `<h2>${inline(c.title)}</h2>` : ''}${md(c.body)}${src}</div>`;
    case 'mnemonic':
      return `<div class="card card-mnemonic"><div class="card-kicker">🧠 Mnemotechnika</div>${md(c.body)}${src}</div>`;
    case 'warning':
      return `<div class="card card-warning"><div class="card-kicker">⚠️ Do sprawdzenia</div>${md(c.body)}${src}</div>`;
    case 'scenario':
      return `<div class="card card-scenario"><div class="card-kicker">🛠️ Scenariusz</div>${c.title ? `<h2>${inline(c.title)}</h2>` : ''}
        <div class="psr"><div class="psr-step p"><span>Problem</span>${inline(c.problem)}</div>
        <div class="psr-step c"><span>Przyczyna</span>${inline(c.cause)}</div>
        <div class="psr-step s"><span>Rozwiązanie</span>${inline(c.solution)}</div></div>${src}</div>`;
    default:
      return '';
  }
}

function openLesson(lesson) {
  const root = openOverlay();
  const n = lesson.cards.length + 1;
  root.innerHTML = `
    <div class="reader">
      <header class="session-top">
        <button class="icon-btn" data-act="close" aria-label="Zamknij">✕</button>
        <div class="progress"><div class="progress-bar"></div></div>
        <span class="session-stat" data-count>1/${n}</span>
      </header>
      <div class="reader-title">${lesson.icon || ''} ${esc(lesson.title)}</div>
      <div class="cards" tabindex="0">
        ${lesson.cards.map((c) => `<div class="card-slide">${renderCard(c)}</div>`).join('')}
        <div class="card-slide"><div class="card card-final">
          <div class="summary-emoji">🎯</div>
          <h2>Sprawdź się</h2>
          <p>${lesson.checks.length} szybkie pytania. Zaliczenie od ${D.config.lessonPassPercent}% odblokowuje następną lekcję.</p>
          <p class="muted-text">Za błąd tracisz ❤️.</p>
          <button class="btn btn-primary btn-block" data-act="start">Zaczynam</button>
        </div></div>
      </div>
      <footer class="session-foot reader-foot">
        <button class="btn btn-ghost" data-act="prev">‹ Wstecz</button>
        <button class="btn btn-primary" data-act="next">Dalej ›</button>
      </footer>
    </div>`;
  const cards = root.querySelector('.cards');
  const bar = root.querySelector('.progress-bar');
  const count = root.querySelector('[data-count]');
  const prev = root.querySelector('[data-act="prev"]');
  const nextB = root.querySelector('[data-act="next"]');
  const cur = () => Math.round(cards.scrollLeft / cards.clientWidth);
  const update = () => {
    const i = Math.min(n - 1, Math.max(0, cur()));
    bar.style.width = `${((i + 1) / n) * 100}%`;
    count.textContent = `${i + 1}/${n}`;
    prev.disabled = i === 0;
    nextB.style.visibility = i === n - 1 ? 'hidden' : 'visible';
  };
  const go = (i) => cards.scrollTo({ left: i * cards.clientWidth, behavior: 'smooth' });
  cards.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  prev.addEventListener('click', () => go(cur() - 1));
  nextB.addEventListener('click', () => go(cur() + 1));
  root.querySelector('[data-act="close"]').addEventListener('click', () => closeOverlay());
  root.querySelector('[data-act="start"]').addEventListener('click', () => {
    if (!requireHearts()) return;
    startLessonQuiz(lesson);
  });
  update();
}

function startLessonQuiz(lesson) {
  const root = overlay;
  session({
    mode: 'lesson',
    questions: questionsFor(lesson.checks),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const s = store.get();
      const pass = !r.outOfHearts && r.total === r.planned && r.percent >= D.config.lessonPassPercent;
      const prog = s.lessons[lesson.id] || { done: false, best: 0, attempts: 0 };
      const firstPass = pass && !prog.done;
      prog.attempts += 1;
      prog.best = Math.max(prog.best, r.total === r.planned ? r.percent : 0);
      prog.done = prog.done || pass;
      s.lessons[lesson.id] = prog;
      store.save();
      const { xpTotal, streakUp } = finishCommon(r, pass ? XP_LESSON_PASS : 0);
      r.xpTotal = xpTotal;
      const list = D.lessonsBySection[lesson.section];
      const nextLesson = list[list.indexOf(lesson) + 1];
      const actions = [];
      if (pass && nextLesson) actions.push({ label: `Następna lekcja: ${nextLesson.title}`, onClick: () => openLesson(nextLesson) });
      if (!pass) actions.push({ label: 'Spróbuj ponownie', onClick: () => { if (requireHearts()) startLessonQuiz(lesson); } });
      if (!pass) actions.push({ label: 'Przeczytaj lekcję jeszcze raz', onClick: () => openLesson(lesson) });
      actions.push({ label: 'Wróć do lekcji', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: pass ? '🎉' : r.outOfHearts ? '💔' : '😕',
        title: pass ? (firstPass ? 'Lekcja zaliczona!' : 'Zaliczone ponownie!') : 'Jeszcze nie tym razem',
        subtitle: pass
          ? (firstPass && nextLesson ? `Odblokowano: ${nextLesson.title}` : `+${XP_LESSON_PASS} XP bonusu za zaliczenie`)
          : r.outOfHearts ? 'Skończyły się serduszka.' : `Potrzebujesz min. ${D.config.lessonPassPercent}%.`,
        extraHTML: streakNote(streakUp),
        actions,
      });
    },
  });
}

// ---------- QUIZ ----------

function quizScopes() {
  const scopes = [];
  for (const sec of D.sections) {
    const qs = D.qBySection[sec.id] || [];
    if (!qs.length) continue;
    scopes.push({ key: `section:${sec.id}`, label: `Cały dział: ${sec.name}`, count: qs.length, ids: qs.map((q) => q.id), group: sec.name });
    for (const l of D.lessonsBySection[sec.id] || []) {
      const tq = D.qByTopic[l.id] || [];
      if (tq.length) scopes.push({ key: `topic:${l.id}`, label: l.title, count: tq.length, ids: tq.map((q) => q.id), group: sec.name, icon: l.icon });
    }
    // tematy pytań bez lekcji
    for (const [topic, tq] of Object.entries(groupBy(qs, 'topic'))) {
      if (!D.lessonById[topic]) scopes.push({ key: `topic:${topic}`, label: topic, count: tq.length, ids: tq.map((q) => q.id), group: sec.name });
    }
  }
  return scopes;
}

// Rozdział n pytań między działy według wag (największe reszty, z limitem dostępnych pytań).
function allocate(bySection, wanted) {
  const secs = D.sections.filter((s) => (bySection[s.id] || []).length);
  const available = secs.reduce((a, s) => a + bySection[s.id].length, 0);
  const n = Math.min(wanted, available);
  const wsum = secs.reduce((a, s) => a + s.weight, 0);
  const alloc = secs.map((s) => {
    const exact = (s.weight / wsum) * n;
    return { s, take: Math.min(Math.floor(exact), bySection[s.id].length), rem: exact - Math.floor(exact) };
  });
  let left = n - alloc.reduce((a, x) => a + x.take, 0);
  while (left > 0) {
    const cand = alloc.filter((x) => x.take < bySection[x.s.id].length).sort((a, b) => b.rem - a.rem || b.s.weight - a.s.weight);
    if (!cand.length) break;
    cand[0].take += 1; cand[0].rem = -1; left -= 1;
    if (cand.every((x) => x.rem === -1)) alloc.forEach((x) => { if (x.rem === -1) x.rem = 0; });
  }
  return { n, alloc, wsum };
}

function pickByPlan(bySection, plan) {
  const ids = [];
  for (const x of plan.alloc) ids.push(...shuffle(bySection[x.s.id].map((q) => q.id)).slice(0, x.take));
  return shuffle(ids);
}

function examPlan() {
  const plan = allocate(D.qBySection, D.config.mockExam.questions);
  return { ...plan, seconds: plan.n * D.config.mockExam.secondsPerQuestion };
}

function sectionBreakdown(answers, passPercent) {
  const per = {};
  for (const a of answers) {
    const p = (per[a.q.section] ||= { ok: 0, n: 0 });
    p.n += 1; if (a.ok) p.ok += 1;
  }
  const order = D.sections.map((s) => s.id).filter((id) => per[id]);
  const html = `<div class="breakdown"><h3>Wynik per dział</h3>
    ${order.map((sid) => {
      const p = per[sid];
      const pct = Math.round((p.ok / p.n) * 100);
      return `<div class="bd-row"><div class="bd-label"><span>${esc(D.sectionById[sid]?.name || sid)}</span><span>${p.ok}/${p.n} · ${pct}%</span></div>
        <div class="bd-bar"><div class="${pct >= passPercent ? 'ok' : 'bad'}" style="width:${pct}%"></div><div class="mark" style="left:${passPercent}%"></div></div></div>`;
    }).join('')}
    </div>`;
  return { per, html };
}

function renderQuiz() {
  const scopes = quizScopes();
  if (!quickScope || !scopes.find((s) => s.key === quickScope)) quickScope = scopes[0]?.key;
  const mistakes = mistakeIds(D.allIds);
  const plan = examPlan();
  let html = statusBar() + '<h1 class="page-title">Quiz</h1>';

  if (!scopes.length) {
    view.innerHTML = html + `<div class="empty"><div class="empty-emoji">📭</div><p>Brak pytań w data/${esc(activeExam.id)}/questions.json. Pojawią się, gdy dodasz notatki i treść.</p></div>`;
    return;
  }

  let lastGroup = null;
  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">⚡</span><div><h2>Szybki quiz</h2><p>${D.config.quickQuizSize} losowych pytań z wybranego działu lub tematu.</p></div></div>
      <div class="chips" role="radiogroup">`;
  for (const sc of scopes) {
    if (sc.group !== lastGroup) { html += `<div class="chip-group">${esc(sc.group)}</div>`; lastGroup = sc.group; }
    html += `<button class="chip ${sc.key === quickScope ? 'on' : ''}" role="radio" aria-checked="${sc.key === quickScope}" data-scope="${esc(sc.key)}">${sc.icon ? sc.icon + ' ' : ''}${esc(sc.label)} <small>${sc.count}</small></button>`;
  }
  html += `</div><button class="btn btn-primary btn-block" data-start="quick">Start</button></section>`;

  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">🩹</span><div><h2>Moje błędy</h2><p>${mistakes.length ? `${mistakes.length} pytań, na których się pomyliłeś. Dobra odpowiedź usuwa pytanie z listy.` : 'Brak błędów do poprawy. Tak trzymaj!'}</p></div></div>
      <button class="btn btn-primary btn-block" data-start="mistakes" ${mistakes.length ? '' : 'disabled'}>Popraw błędy${mistakes.length ? ` (${Math.min(mistakes.length, MISTAKES_SESSION_MAX)})` : ''}</button>
    </section>`;

  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">🏁</span><div><h2>Próbny egzamin</h2>
      <p>${plan.n} pytań · ${Math.round(plan.seconds / 60)} min · bez podpowiedzi w trakcie, wynik i przegląd błędów na końcu. Nie zużywa serduszek.</p></div></div>
      <ul class="plan">${plan.alloc.map((x) => `<li><span>${esc(x.s.name)}</span><span>${x.take} pyt. · waga ${x.s.weight}%</span></li>`).join('')}</ul>
      ${D.sections.some((s) => !sectionHasContent(s.id)) ? `<p class="muted-text">Losowanie tylko z działów, które mają pytania. Pozostałe: ${D.sections.filter((s) => !sectionHasContent(s.id)).map((s) => esc(s.name)).join(', ')} – wkrótce.</p>` : ''}
      <button class="btn btn-primary btn-block" data-start="exam">Rozpocznij egzamin</button>
    </section>`;

  view.innerHTML = html;
  view.querySelectorAll('[data-scope]').forEach((b) => b.addEventListener('click', () => {
    quickScope = b.dataset.scope;
    view.querySelectorAll('[data-scope]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', String(x === b)); });
  }));
  view.querySelector('[data-start="quick"]').addEventListener('click', () => {
    if (!requireHearts()) return;
    const sc = scopes.find((s) => s.key === quickScope);
    startQuick(sc);
  });
  view.querySelector('[data-start="mistakes"]').addEventListener('click', () => {
    if (!requireHearts()) return;
    startSimple('mistakes', shuffle(mistakeIds(D.allIds).slice(0, MISTAKES_SESSION_MAX)));
  });
  view.querySelector('[data-start="exam"]').addEventListener('click', startExam);
}

function startQuick(sc) {
  const ids = shuffle(sc.ids).slice(0, D.config.quickQuizSize);
  startSimple('quick', ids, () => startQuick(sc), sc.label);
}

function startSimple(mode, ids, again, label) {
  const root = overlay;
  session({
    mode,
    questions: questionsFor(ids),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { xpTotal, streakUp } = finishCommon(r);
      r.xpTotal = xpTotal;
      const titles = { quick: 'Quiz ukończony!', mistakes: 'Błędy przerobione!', review: 'Powtórka zrobiona!' };
      const actions = [];
      if (mode === 'quick' && again) actions.push({ label: 'Jeszcze raz', onClick: () => { if (requireHearts()) again(); } });
      if (mode === 'mistakes' && mistakeIds(D.allIds).length) actions.push({ label: `Dalej poprawiaj (${mistakeIds(D.allIds).length})`, onClick: () => { if (requireHearts()) startSimple('mistakes', shuffle(mistakeIds(D.allIds).slice(0, MISTAKES_SESSION_MAX))); } });
      if (mode === 'review' && dueIds(D.allIds).length) actions.push({ label: `Kolejne powtórki (${dueIds(D.allIds).length})`, onClick: () => startSimple('review', dueIds(D.allIds).slice(0, REVIEW_SESSION_MAX)) });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: r.outOfHearts ? '💔' : r.percent >= 80 ? '🎉' : r.percent >= 50 ? '💪' : '📚',
        title: r.outOfHearts ? 'Koniec serduszek' : titles[mode],
        subtitle: label || (r.outOfHearts ? `Przerwano po ${r.total} z ${r.planned} pytań.` : ''),
        extraHTML: streakNote(streakUp),
        actions,
      });
    },
  });
}

function startExam() {
  const plan = examPlan();
  const ids = pickByPlan(D.qBySection, plan);
  const root = overlay;
  session({
    mode: 'exam',
    questions: questionsFor(ids),
    seconds: plan.seconds,
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { xpTotal, streakUp } = finishCommon(r);
      r.xpTotal = xpTotal;
      const { per, html: breakdown } = sectionBreakdown(r.answers, 65);
      const s = store.get();
      s.history[0].perSection = per;
      store.save();
      renderSummary(root, r, {
        emoji: r.percent >= 80 ? '🏆' : r.percent >= 65 ? '👍' : '📚',
        title: `Wynik: ${r.percent}%`,
        subtitle: `${r.correct} z ${r.total} poprawnych${r.timedOut ? ' · skończył się czas' : ''}`,
        extraHTML: breakdown + streakNote(streakUp),
        actions: [
          { label: 'Nowy egzamin', onClick: () => startExam() },
          { label: 'Gotowe', onClick: () => closeOverlay() },
        ],
      });
    },
  });
}

// ---------- FINAL EXAM ----------

function finalCfg() {
  return { questions: 60, minutes: 105, passPercent: 67, ...(D.config.finalExam || {}) };
}

function examMistakeIds() {
  return mistakeIds(D.allIds).filter((id) => id.startsWith('fe-'));
}

function renderFinal() {
  const cfg = finalCfg();
  let html = statusBar() + '<h1 class="page-title">Final Exam</h1>';
  if (!D.exam.length) {
    view.innerHTML = html + `<div class="empty"><div class="empty-emoji">📭</div><p>Brak pytań w data/${esc(activeExam.id)}/exam.json. Pojawią się, gdy dodasz pulę egzaminacyjną.</p></div>`;
    return;
  }
  const plan = allocate(D.examBySection, cfg.questions);
  const attempts = store.get().history.filter((x) => x.mode === 'final');
  const full = attempts.filter((x) => x.full);
  const best = full.length ? Math.max(...full.map((x) => x.percent)) : null;
  const passed = (e) => e.passed ?? e.percent >= cfg.passPercent;
  const passes = full.filter(passed).length;
  const errs = examMistakeIds();
  const allMin = Math.round((D.exam.length * cfg.minutes) / cfg.questions);

  html += focusCard();
  html += myTestCard();
  html += sectionTestCard();
  html += `<section class="final-hero">
      <div class="summary-emoji">🎓</div>
      <h2>Egzamin jak prawdziwy</h2>
      <p class="muted-text">${esc(D.config.exam)}</p>
      <div class="final-facts">
        <div><b>${plan.n}</b><span>pytań</span></div>
        <div><b>${Math.round((plan.n * cfg.minutes) / cfg.questions)}</b><span>minut</span></div>
        <div><b>${cfg.passPercent}%</b><span>do zdania</span></div>
      </div>
      <button class="btn btn-primary btn-block" data-start="final">Rozpocznij egzamin</button>
      <p class="muted-text">Losowanie z ${D.exam.length} pytań egzaminacyjnych według wag działów. Bez podpowiedzi w trakcie. Na końcu wynik, werdykt ZALICZONY / NIEZALICZONY i omówienie błędów. Nie zużywa serduszek.</p>
    </section>`;

  html += learnCard();
  html += practiceCard();
  html += drillCard();

  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">📊</span><div><h2>Twoje wyniki</h2>
      <p>${full.length ? `Podejścia: ${full.length} · zdane: ${passes} · najlepszy wynik: <strong>${best}%</strong>` : 'Nie było jeszcze żadnego podejścia.'}</p></div></div>
      ${attempts.length ? `<ul class="plan">${attempts.slice(0, 8).map((e) => `<li><span>${new Date(e.at).toLocaleString('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${e.full ? '' : ' · maraton'}</span>
        <span><strong>${e.percent}%</strong> · ${e.correct}/${e.total} · <span class="${passed(e) ? 'tag-pass' : 'tag-fail'}">${passed(e) ? 'ZDANY' : 'NIEZDANY'}</span></span></li>`).join('')}</ul>` : ''}
    </section>`;

  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">🏃</span><div><h2>Maraton: wszystkie ${D.exam.length}</h2>
      <p>Cała pula w losowej kolejności · ${allMin} min. Dobre na koniec nauki.</p></div></div>
      <button class="btn btn-ghost btn-block" data-start="final-all">Start maratonu</button>
    </section>`;

  html += `<section class="mode-card">
      <div class="mode-head"><span class="mode-emoji">🩹</span><div><h2>Błędy z egzaminu</h2>
      <p>${errs.length ? `${errs.length} pytań egzaminacyjnych z ostatnią złą odpowiedzią. Tu od razu widzisz wyjaśnienie.` : 'Brak błędów z egzaminu do poprawy.'}</p></div></div>
      <button class="btn btn-ghost btn-block" data-start="final-mistakes" ${errs.length ? '' : 'disabled'}>Popraw błędy${errs.length ? ` (${Math.min(errs.length, MISTAKES_SESSION_MAX)})` : ''}</button>
    </section>`;

  html += `<section class="mode-card"><h2>Pula pytań</h2>
      <ul class="plan">${plan.alloc.map((x) => `<li><span>${esc(x.s.name)}</span><span>${x.take} z ${D.examBySection[x.s.id].length} · waga ${x.s.weight}%</span></li>`).join('')}</ul>
      <p class="muted-text">Źródła: ${[...new Set(D.exam.map((q) => q.source))].map(esc).join(", ")}. Pytania, które PDF oznacza jako „not fully confirmed”, mają adnotację w wyjaśnieniu.</p>
    </section>`;

  view.innerHTML = html;
  view.querySelector('[data-start="final"]').addEventListener('click', () => startFinal(false));
  view.querySelector('[data-start="final-all"]').addEventListener('click', () => startFinal(true));
  view.querySelector('[data-start="final-mistakes"]').addEventListener('click', () => {
    startSimple('mistakes', shuffle(examMistakeIds().slice(0, MISTAKES_SESSION_MAX)));
  });
  bindSectionTest();
  view.querySelector('[data-my="start"]')?.addEventListener('click', () => startMyTest());
  view.querySelector('[data-my="list"]')?.addEventListener('click', openMyTestList);
  view.querySelector('[data-focus="start"]')?.addEventListener('click', startFocus);
  view.querySelector('[data-focus="check"]')?.addEventListener('click', startFocusCheck);
  view.querySelector('[data-focus="hard"]')?.addEventListener('click', openHardList);
  view.querySelectorAll('[data-learn]').forEach((b) => b.addEventListener('click', () => {
    const v = b.dataset.learn;
    if (v === 'all') openLearnList(null);
    else openLearnList(learnLevels()[Number(v)]);
  }));
  view.querySelectorAll('[data-practice]').forEach((b) => b.addEventListener('click', () => openLearnList(learnLevels('practice')[Number(b.dataset.practice)])));
  view.querySelectorAll('[data-drill]').forEach((b) => b.addEventListener('click', () => startDrill(learnLevels()[Number(b.dataset.drill)])));
}

// ---------- SPRINT DO EGZAMINU ----------
// Pomija to, co umiesz, powtarza to, co trudne, a nowe pytania bierze od najcenniejszych działów.

function focusCard() {
  const { known, hard, new: fresh } = focus.split(D.exam);
  const left = hard.length + fresh.length;
  const pct = Math.round((known.length / D.exam.length) * 100);
  const knownIds = new Set(known.map((q) => q.id));
  const rows = D.sections.filter((s) => D.examBySection[s.id]?.length).sort((a, b) => b.weight - a.weight);
  return `<section class="mode-card focus-card">
      <div class="mode-head"><span class="mode-emoji">🔥</span><div><h2>Sprint do egzaminu</h2>
      <p>Tylko to, czego jeszcze nie umiesz. Umiane pomijasz, a pytanie z błędem wraca po chwili i w kolejnych seriach, aż odpowiesz dobrze ${focus.HARD_STREAK} razy z rzędu.</p></div></div>
      <div class="learn-progress"><div class="learn-progress-bar" style="width:${pct}%"></div></div>
      <div class="focus-stats">
        <div class="known"><b>${known.length}</b><span>umiem</span></div>
        <div class="hard"><b>${hard.length}</b><span>trudne</span></div>
        <div class="new"><b>${fresh.length}</b><span>niesprawdzone</span></div>
      </div>
      ${left
        ? `<button class="btn btn-primary btn-block" data-focus="start">Start: seria ${Math.min(left, focus.FOCUS_SIZE)} pytań</button>`
        : '<div class="verdict pass">🏆 Umiesz całą pulę<small>Sprawdź się teraz w Final Exam</small></div>'}
      ${hard.length ? `<button class="btn btn-ghost btn-block" data-focus="hard">Przeczytaj trudne z odpowiedziami (${hard.length})</button>` : ''}
      ${known.length ? `<button class="btn btn-ghost btn-block" data-focus="check">Sprawdź, czy dalej umiesz (${Math.min(known.length, focus.FOCUS_SIZE)} losowych)</button>` : ''}
      <details class="focus-sections"><summary>Postęp w działach</summary>
        <ul class="plan">${rows.map((s) => `<li><span>${esc(s.name)}</span><span>${D.examBySection[s.id].filter((q) => knownIds.has(q.id)).length} z ${D.examBySection[s.id].length} · waga ${s.weight}%</span></li>`).join('')}</ul>
      </details>
    </section>`;
}

function startFocus() {
  const value = Object.fromEntries(D.sections.map((s) => [s.id, s.weight / (D.examBySection[s.id]?.length || 1)]));
  const { session: qs, reserve } = focus.pick(D.exam, value);
  if (!qs.length) return closeOverlay();
  runFocus(shuffle(qs), reserve);
}

function startFocusCheck() {
  runFocus(shuffle(focus.split(D.exam).known).slice(0, focus.FOCUS_SIZE), []);
}

function runFocus(questions, reserve) {
  const before = focus.split(D.exam).known.length;
  const root = overlay;
  session({
    mode: 'focus',
    questions,
    repeatWrong: true,
    onAnswer: (q, ok) => focus.answer(q.id, ok),
    onGuess: (q) => focus.markGuess(q.id),
    canSkip: (q) => focus.status(q.id) === 'new', // trudne trzeba udowodnić odpowiedzią
    onSkip: (q) => { focus.markKnown(q.id); return reserve.shift() || null; },
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { known, hard, new: fresh } = focus.split(D.exam);
      const left = hard.length + fresh.length;
      let streakUp = false;
      if (r.total) {
        const res = finishCommon(r);
        r.xpTotal = res.xpTotal;
        streakUp = res.streakUp;
      }
      const diff = known.length - before;
      const actions = [];
      if (left) actions.push({ label: `Następna seria (zostało ${left})`, onClick: startFocus });
      if (hard.length) actions.push({ label: `Przeczytaj trudne (${hard.length})`, onClick: openHardList });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: left ? '🔥' : '🏆',
        title: left ? 'Seria zrobiona!' : 'Umiesz całą pulę!',
        subtitle: `Umiesz ${known.length} z ${D.exam.length}${diff ? ` (${diff > 0 ? '+' : '−'}${Math.abs(diff)} w tej serii)` : ''} · trudne: ${hard.length} · niesprawdzone: ${fresh.length}`,
        extraHTML: streakNote(streakUp),
        actions,
      });
    },
  });
}

function openHardList() {
  const { hard } = focus.split(D.exam);
  const root = openOverlay();
  root.innerHTML = `
    <div class="study">
      <header class="session-top">
        <button class="icon-btn" data-act="close" aria-label="Zamknij">✕</button>
        <div class="study-title">🔥 Trudne pytania (${hard.length})</div>
      </header>
      <p class="muted-text study-intro">Najczęściej mylone na początku. Przy każdym powiedz na głos: „to jest to, bo…”.</p>
      ${hard.map(studyItem).join('')}
      <div class="study-foot"><button class="btn btn-primary btn-block" data-act="go">Start serii</button></div>
    </div>`;
  root.querySelector('[data-act="close"]').addEventListener('click', () => closeOverlay());
  root.querySelector('[data-act="go"]').addEventListener('click', startFocus);
}

// ---------- TEST Z DZIAŁÓW ----------
// Pytania z puli Final Exam tylko z wybranych działów. Startowy wybór: sections.json → sectionTest.

const SECTION_TEST_SIZES = [20, 40, 0];

function sectionTestPool() {
  return D.exam.filter((q) => secTest.ids.has(q.section));
}

function sectionTestCard() {
  const secs = D.sections.filter((s) => D.examBySection[s.id]?.length);
  secTest ||= { ids: new Set(D.config.sectionTest || [secs[0]?.id]), size: 20 };
  return `<section class="mode-card sectest-card">
      <div class="mode-head"><span class="mode-emoji">🎯</span><div><h2>Test z działów</h2>
      <p>Zaznacz działy i liczbę pytań. Wyjaśnienie widzisz po każdej odpowiedzi, a krótsze testy biorą najpierw pytania, których dawno nie było.</p></div></div>
      <div class="chips">${secs.map((s) => `<button class="chip ${secTest.ids.has(s.id) ? 'on' : ''}" aria-pressed="${secTest.ids.has(s.id)}" data-sec="${esc(s.id)}">${esc(s.name)} <small>${D.examBySection[s.id].length}</small></button>`).join('')}</div>
      <div class="chips">${SECTION_TEST_SIZES.map((n) => `<button class="chip ${secTest.size === n ? 'on' : ''}" aria-pressed="${secTest.size === n}" data-size="${n}">${n ? `${n} pytań` : 'Wszystkie'}</button>`).join('')}</div>
      <button class="btn btn-primary btn-block" data-sectest="start"></button>
    </section>`;
}

function bindSectionTest() {
  const card = view.querySelector('.sectest-card');
  const start = card.querySelector('[data-sectest="start"]');
  const paint = () => {
    const pool = sectionTestPool().length;
    const n = secTest.size ? Math.min(secTest.size, pool) : pool;
    start.disabled = !pool;
    start.textContent = pool ? `Start (${n} z ${pool})` : 'Wybierz dział';
    card.querySelectorAll('.chip').forEach((c) => {
      const on = c.dataset.sec ? secTest.ids.has(c.dataset.sec) : secTest.size === Number(c.dataset.size);
      c.classList.toggle('on', on);
      c.setAttribute('aria-pressed', String(on));
    });
  };
  card.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
    const id = c.dataset.sec;
    if (!id) secTest.size = Number(c.dataset.size);
    else if (!secTest.ids.delete(id)) secTest.ids.add(id);
    paint();
  }));
  start.addEventListener('click', () => startSectionTest());
  paint();
}

function startSectionTest(only) {
  const { srs } = store.get();
  // tasowanie przed sortowaniem: przy remisie (np. same nowe pytania) kolejność jest losowa
  const pool = shuffle(sectionTestPool()).sort((a, b) => (srs[a.id]?.last || 0) - (srs[b.id]?.last || 0));
  const questions = only || (secTest.size ? pool.slice(0, secTest.size) : pool);
  if (!questions.length) return closeOverlay();
  const root = overlay;
  session({
    mode: 'sections',
    questions: shuffle(questions),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { xpTotal, streakUp } = finishCommon(r);
      r.xpTotal = xpTotal;
      const pass = finalCfg().passPercent;
      const wrong = r.answers.filter((a) => !a.ok).map((a) => D.qById[a.q.id]);
      const actions = [];
      if (wrong.length) actions.push({ label: `Powtórz błędne (${wrong.length})`, onClick: () => startSectionTest(wrong) });
      actions.push({ label: 'Nowy test z tych działów', onClick: () => startSectionTest() });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: r.percent >= 80 ? '🎉' : r.percent >= pass ? '👍' : '📚',
        title: `Wynik: ${r.percent}%`,
        subtitle: `${r.correct} z ${r.total} poprawnych · próg na egzaminie: ${pass}%`,
        extraHTML: sectionBreakdown(r.answers, pass).html + streakNote(streakUp),
        actions,
      });
    },
  });
}

// ---------- MÓJ TEST ----------

function myTestCard() {
  const n = myTest.ids(D.allIds).length;
  return `<section class="mode-card mytest-card">
      <div class="mode-head"><span class="mode-emoji">📌</span><div><h2>Mój test</h2>
      <p>${n ? `Dodane pytania: <strong>${n}</strong>. Quiz w losowej kolejności, z wyjaśnieniem po każdej odpowiedzi.` : 'Przy każdym pytaniu jest przycisk „＋ Do testu”. Dodaj nim pytania, a tutaj zrobisz z nich quiz.'}</p></div></div>
      <button class="btn btn-primary btn-block" data-my="start" ${n ? '' : 'disabled'}>Zacznij mój test${n ? ` (${n})` : ''}</button>
      ${n ? '<button class="btn btn-ghost btn-block" data-my="list">Zobacz i edytuj listę</button>' : ''}
    </section>`;
}

function startMyTest(only) {
  const ids = only || myTest.ids(D.allIds);
  if (!ids.length) return closeOverlay();
  const root = overlay;
  session({
    mode: 'mytest',
    questions: shuffle(questionsFor(ids)),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { xpTotal, streakUp } = finishCommon(r);
      r.xpTotal = xpTotal;
      const wrong = r.answers.filter((a) => !a.ok).map((a) => a.q.id);
      const all = myTest.ids(D.allIds).length;
      const actions = [];
      if (wrong.length) actions.push({ label: `Powtórz błędne (${wrong.length})`, onClick: () => startMyTest(wrong) });
      if (all) actions.push({ label: `Cały test jeszcze raz (${all})`, onClick: () => startMyTest() });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: r.percent >= 80 ? '🎉' : r.percent >= 50 ? '💪' : '📚',
        title: `Mój test: ${r.percent}%`,
        subtitle: `${r.correct} z ${r.total} poprawnych`,
        extraHTML: streakNote(streakUp),
        actions,
      });
    },
  });
}

function openMyTestList() {
  const qs = questionsFor(myTest.ids(D.allIds));
  const root = openOverlay();
  root.innerHTML = `
    <div class="study">
      <header class="session-top">
        <button class="icon-btn" data-act="close" aria-label="Zamknij">✕</button>
        <div class="study-title">📌 Mój test (${qs.length})</div>
      </header>
      <p class="muted-text study-intro">Kliknij „✓ W teście”, żeby usunąć pytanie z listy.</p>
      ${qs.map(studyItem).join('')}
      <div class="study-foot"><button class="btn btn-primary btn-block" data-act="go">Zacznij test</button>
        <button class="btn btn-ghost btn-block" data-act="clear">Wyczyść całą listę</button></div>
    </div>`;
  root.querySelector('[data-act="close"]').addEventListener('click', () => closeOverlay());
  root.querySelector('[data-act="go"]').addEventListener('click', () => startMyTest());
  root.querySelector('[data-act="clear"]').addEventListener('click', () => {
    if (!confirm('Usunąć wszystkie pytania z Mojego testu?')) return;
    myTest.clear();
    closeOverlay();
  });
}

// ---------- LEARN THE EXAM ----------
// Pula Final Exam po kolei, narastająco: poziom 1 = pytania 1–5, poziom 2 = te same 5 + 5 nowych (1–10), itd.
// Najpierw nowe pytania z odpowiedziami i wyjaśnieniami, potem sprawdzian ze wszystkich pytań poziomu.
// Wszystkie poziomy są otwarte; wynik 100% oznacza poziom jako zaliczony (✓). Blokada działa tylko w Odpowiadaj sam.

const LEARN_STEP = 5;
const DRILL_PASS = 60; // próg zaliczenia (%) w Odpowiadaj sam

// kind 'practice' (Practice questions): moduł ma tylko swoje nowe pytania (1–5, 6–10…), bez powtarzania wcześniejszych.
function learnLevels(kind = 'cumulative') {
  const solo = kind === 'practice';
  const qs = D.exam.slice().sort((a, b) => (a.n || 0) - (b.n || 0));
  const levels = [];
  for (let from = 0; from < qs.length; from += LEARN_STEP) {
    const to = Math.min(from + LEARN_STEP, qs.length);
    levels.push({
      kind, idx: levels.length, no: levels.length + 1, from: from + 1, to,
      name: solo ? 'Moduł' : 'Poziom',
      first: solo ? from + 1 : 1, // pierwsze pytanie w sprawdzianie
      qs: qs.slice(solo ? from : 0, to), fresh: qs.slice(from, to), old: solo ? [] : qs.slice(0, from),
    });
  }
  return levels;
}

// kind: 'cumulative' (Learn the exam), 'practice' (Practice questions) albo 'drill' (Odpowiadaj sam) – osobny postęp
function learnPassed(kind = 'cumulative') {
  const s = store.get();
  if (!s.learn || typeof s.learn !== 'object') s.learn = {};
  if (!s.learn[kind]) s.learn[kind] = {};
  return s.learn[kind];
}

function learnUnlocked(lv, kind = 'cumulative') {
  return kind !== 'drill' || lv.idx === 0 || !!learnPassed(kind)[lv.idx];
}

function levelsBlock(kind, attr, emptyLabel) {
  const levels = learnLevels(kind);
  const passed = learnPassed(kind);
  const done = levels.filter((lv) => passed[lv.no]).length;
  const known = levels.filter((lv) => passed[lv.no]).reduce((a, lv) => (kind === 'practice' ? a + lv.qs.length : Math.max(a, lv.to)), 0);
  const cur = levels.find((lv) => !passed[lv.no]);
  const pct = levels.length ? Math.round((done / levels.length) * 100) : 0;
  return `<div class="learn-progress"><div class="learn-progress-bar" style="width:${pct}%"></div></div>
      <p class="muted-text">Zaliczone ${kind === 'practice' ? 'moduły' : 'poziomy'}: <strong>${done} z ${levels.length}</strong> · opanowane pytania: <strong>${known} z ${D.exam.length}</strong></p>
      ${cur
        ? `<button class="btn btn-primary btn-block" ${attr}="${cur.idx}">${done ? 'Kontynuuj' : 'Zacznij'}: ${cur.name.toLowerCase()} ${cur.no} (pytania ${cur.first}–${cur.to})</button>`
        : `<div class="verdict pass">🏆 ${emptyLabel}</div>`}
      <div class="learn-levels">${levels.map((lv) => {
        const ok = passed[lv.no];
        const open = learnUnlocked(lv, kind);
        return `<button class="learn-level ${ok ? 'done' : open ? 'open' : 'locked'}" ${attr}="${lv.idx}" ${open ? '' : 'disabled'} title="${lv.name} ${lv.no}: pytania ${lv.first}–${lv.to}">
          <b>${ok ? '✓' : open ? lv.no : '🔒'}</b><small>${lv.first}–${lv.to}</small></button>`;
      }).join('')}</div>`;
}

function learnCard() {
  return `<section class="mode-card learn-card">
      <div class="mode-head"><span class="mode-emoji">📖</span><div><h2>Learn the exam</h2>
      <p>Egzamin z odpowiedziami. Najpierw czytasz nowe pytania z poprawnymi odpowiedziami i wyjaśnieniami, potem sprawdzian. Poziom 1 to pytania 1–${LEARN_STEP}, a każdy kolejny to te same pytania plus ${LEARN_STEP} nowych (1–10, 1–15…). Wszystkie poziomy są otwarte, a ✓ dostaje poziom zaliczony na 100%.</p></div></div>
      ${levelsBlock('cumulative', 'data-learn', 'Cała pula opanowana na 100%')}
      <button class="btn btn-ghost btn-block" data-learn="all">Wszystkie pytania z odpowiedziami (${D.exam.length})</button>
    </section>`;
}

function practiceCard() {
  return `<section class="mode-card practice-card">
      <div class="mode-head"><span class="mode-emoji">📝</span><div><h2>Practice questions</h2>
      <p>Każdy moduł to ${LEARN_STEP} nowych pytań (1–${LEARN_STEP}, ${LEARN_STEP + 1}–${LEARN_STEP * 2}…), bez powtarzania wcześniejszych. Najpierw czytasz pytania z odpowiedziami, potem sprawdzian tylko z tego modułu. Wszystkie moduły są otwarte, a ✓ dostaje moduł zaliczony na 100%.</p></div></div>
      ${levelsBlock('practice', 'data-practice', 'Wszystkie moduły zaliczone na 100%')}
    </section>`;
}

function drillCard() {
  return `<section class="mode-card drill-card">
      <div class="mode-head"><span class="mode-emoji">✍️</span><div><h2>Odpowiadaj sam</h2>
      <p>Te same partie (1–${LEARN_STEP}, 1–10, 1–15…), ale bez podglądu odpowiedzi i bez podpowiedzi w trakcie, jak na egzaminie. Wynik i omówienie błędów dopiero na końcu partii. Następny poziom odblokowuje wynik od ${DRILL_PASS}%.</p></div></div>
      ${levelsBlock('drill', 'data-drill', 'Wszystkie poziomy zaliczone samodzielnie')}
    </section>`;
}

function startDrill(lv) {
  const root = overlay;
  session({
    mode: 'drill',
    questions: shuffle(lv.qs),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const pass = r.total > 0 && (r.correct / r.total) * 100 >= DRILL_PASS;
      const passed = learnPassed('drill');
      const first = pass && !passed[lv.no];
      if (pass) passed[lv.no] = true;
      store.save();
      const { xpTotal, streakUp } = finishCommon(r, first ? XP_LESSON_PASS : 0);
      r.xpTotal = xpTotal;
      const next = learnLevels()[lv.idx + 1];
      const unanswered = r.answers.filter((a) => a.given == null).length;
      const actions = [];
      if (pass && next) actions.push({ label: `Poziom ${next.no}: pytania 1–${next.to}`, onClick: () => startDrill(next) });
      if (!pass) actions.push({ label: 'Spróbuj ponownie', onClick: () => startDrill(lv) });
      if (!pass) actions.push({ label: 'Zobacz pytania z odpowiedziami', onClick: () => openLearnList(lv) });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: pass ? (next ? '🎉' : '🏆') : '📚',
        title: pass ? (next ? `Poziom ${lv.no} zaliczony!` : 'Cała pula zaliczona!') : `Wynik: ${r.percent}%`,
        subtitle: pass
          ? (next ? `Odblokowano poziom ${next.no}: pytania 1–${next.to} (${next.fresh.length} nowe).` : 'Zaliczyłeś wszystkie poziomy samodzielnie.')
          : `${r.correct} z ${r.total}${unanswered ? ` · bez odpowiedzi: ${unanswered}` : ''}. Żeby przejść dalej, potrzebujesz co najmniej ${DRILL_PASS}%.`,
        extraHTML: `<div class="verdict ${pass ? 'pass' : 'fail'}">${pass ? `✅ ${r.percent}% – ZALICZONE` : `❌ PONIŻEJ ${DRILL_PASS}%`}<small>Poziom ${lv.no} · pytania 1–${lv.to}</small></div>` + streakNote(streakUp),
        actions,
      });
    },
  });
}

function studyItem(q, i) {
  const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
  let body;
  if (q.type === 'match') {
    body = `<div class="review-row ok"><span>Poprawnie:</span> ${inline(answerText(q, q.correct)).replace(/\n/g, '<br>')}</div>`;
  } else {
    body = `<div class="options study-options">${q.options.map((o) => `<div class="option ${corr.includes(o.id) ? 'correct' : 'dim'}">
        <span class="opt-key">${corr.includes(o.id) ? '✓' : ''}</span><span>${inline(o.text)}</span></div>`).join('')}</div>`;
  }
  return `<article class="study-item">
      <div class="study-n">Pytanie ${q.n ?? i + 1}${q.uncertain ? ' · <span class="tag-fail">niepewne</span>' : ''}${myTest.testButton(q.id)}</div>
      <div class="review-q">${inline(q.question)}</div>
      ${body}
      <div class="review-expl">${inline(q.explanation)}</div>
      <div class="fb-source">📄 ${esc(q.source)}</div>
    </article>`;
}

function openLearnList(lv) {
  const root = openOverlay();
  const qs = lv ? lv.fresh : D.exam.slice().sort((a, b) => (a.n || 0) - (b.n || 0));
  root.innerHTML = `
    <div class="study">
      <header class="session-top">
        <button class="icon-btn" data-act="close" aria-label="Zamknij">✕</button>
        <div class="study-title">${lv ? `${lv.kind === 'practice' ? '📝' : '📖'} ${lv.name} ${lv.no} · pytania ${lv.first}–${lv.to}` : `📖 Wszystkie pytania z odpowiedziami (${qs.length})`}</div>
      </header>
      ${lv ? `<p class="muted-text study-intro">${lv.old.length ? `Nowe pytania ${lv.from}–${lv.to}` : `Pytania ${lv.first}–${lv.to}`}: przeczytaj je i zapamiętaj poprawne odpowiedzi (zaznaczone na zielono). Potem sprawdzian z pytań ${lv.first}–${lv.to} (${lv.qs.length}) w losowej kolejności: wynik 100% zalicza ${lv.name.toLowerCase()} (✓).</p>` : ''}
      ${qs.map(studyItem).join('')}
      ${lv && lv.old.length ? `<details class="review study-old"><summary>Powtórka: pytania 1–${lv.old.length} z odpowiedziami</summary>${lv.old.map(studyItem).join('')}</details>` : ''}
      ${lv ? `<div class="study-foot"><button class="btn btn-primary btn-block" data-act="test">Sprawdź się (${lv.qs.length} pytań)</button></div>` : ''}
    </div>`;
  root.querySelector('[data-act="close"]').addEventListener('click', () => closeOverlay());
  root.querySelector('[data-act="test"]')?.addEventListener('click', () => startLearnTest(lv));
}

function startLearnTest(lv) {
  const root = overlay;
  session({
    mode: lv.kind === 'practice' ? 'practice' : 'learn',
    questions: shuffle(lv.qs),
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const pass = r.total === r.planned && r.correct === r.total;
      const passed = learnPassed(lv.kind);
      const first = pass && !passed[lv.no];
      if (pass) passed[lv.no] = true;
      store.save();
      const { xpTotal, streakUp } = finishCommon(r, first ? XP_LESSON_PASS : 0);
      r.xpTotal = xpTotal;
      const next = learnLevels(lv.kind)[lv.idx + 1];
      const actions = [];
      if (pass && next) actions.push({ label: `${next.name} ${next.no}: ${next.old.length ? '+' : ''}${next.fresh.length} nowe (pytania ${next.first}–${next.to})`, onClick: () => openLearnList(next) });
      if (!pass) actions.push({ label: 'Spróbuj ponownie', onClick: () => startLearnTest(lv) });
      if (!pass) actions.push({ label: 'Przeczytaj odpowiedzi jeszcze raz', onClick: () => openLearnList(lv) });
      actions.push({ label: 'Gotowe', onClick: () => closeOverlay() });
      renderSummary(root, r, {
        emoji: pass ? (next ? '🎉' : '🏆') : '📚',
        title: pass ? `${lv.name} ${lv.no} zaliczony!` : 'Jeszcze nie 100%',
        subtitle: pass
          ? (next ? `Następny: ${next.name.toLowerCase()} ${next.no}, pytania ${next.first}–${next.to} (${next.fresh.length} nowe).` : `To był ostatni ${lv.name.toLowerCase()}.`)
          : `${r.correct} z ${r.total}. Do zaliczenia (✓) potrzebujesz kompletu.`,
        extraHTML: streakNote(streakUp),
        actions,
      });
    },
  });
}

function startFinal(all) {
  const cfg = finalCfg();
  const ids = all ? shuffle(D.exam.map((q) => q.id)) : pickByPlan(D.examBySection, allocate(D.examBySection, cfg.questions));
  const seconds = Math.round((ids.length * cfg.minutes * 60) / cfg.questions);
  const root = overlay;
  session({
    mode: 'final',
    questions: questionsFor(ids),
    seconds,
    onExit: () => closeOverlay(),
    onFinish: (r) => {
      const { xpTotal, streakUp } = finishCommon(r);
      r.xpTotal = xpTotal;
      const pass = r.total > 0 && (r.correct / r.total) * 100 >= cfg.passPercent;
      const { per, html: breakdown } = sectionBreakdown(r.answers, cfg.passPercent);
      const s = store.get();
      Object.assign(s.history[0], { perSection: per, full: !all, passed: pass });
      store.save();
      const unanswered = r.answers.filter((a) => a.given == null).length;
      const verdict = `<div class="verdict ${pass ? 'pass' : 'fail'}">${pass ? '✅ ZALICZONY' : '❌ NIEZALICZONY'}
        <small>Próg ${cfg.passPercent}% · potrzeba ${Math.ceil((cfg.passPercent / 100) * r.total)} z ${r.total}${unanswered ? ` · bez odpowiedzi: ${unanswered}` : ''}</small></div>`;
      renderSummary(root, r, {
        emoji: pass ? '🏆' : r.percent >= cfg.passPercent - 10 ? '💪' : '📚',
        title: `Wynik: ${r.percent}%`,
        subtitle: `${r.correct} z ${r.total} poprawnych${r.timedOut ? ' · skończył się czas' : ''}`,
        extraHTML: verdict + breakdown + streakNote(streakUp),
        actions: [
          { label: all ? 'Nowy maraton' : 'Nowy egzamin', onClick: () => startFinal(all) },
          { label: 'Gotowe', onClick: () => closeOverlay() },
        ],
      });
    },
  });
}

// ---------- POWTÓRKI ----------

function renderReview() {
  const due = dueIds(D.allIds);
  const boxes = boxCounts(D.allIds);
  const seen = boxes.reduce((a, b) => a + b, 0);
  const nd = nextDue(D.allIds);
  const max = Math.max(1, ...boxes);
  let html = statusBar() + '<h1 class="page-title">Powtórki</h1>';
  html += `<section class="hero ${due.length ? '' : 'calm'}">
      <div class="hero-num">${due.length}</div>
      <div class="hero-label">powtórek na dziś</div>
      ${due.length
        ? `<button class="btn btn-primary btn-block" data-start="review">Powtarzaj${due.length > REVIEW_SESSION_MAX ? ` (${REVIEW_SESSION_MAX})` : ''}</button><p class="muted-text">Powtórki nie zużywają serduszek.</p>`
        : `<p class="muted-text">${seen ? (nd ? `Następna powtórka: ${new Date(nd).toLocaleString('pl-PL', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}` : '') : 'Zrób lekcję albo quiz – pytania trafią do pudełek.'}</p>`}
    </section>`;
  html += `<section class="mode-card"><h2>Pudełka Leitnera</h2>
      <div class="boxes">${boxes.map((c, i) => `<div class="box"><div class="box-bar"><div style="height:${(c / max) * 100}%"></div></div>
        <div class="box-count">${c}</div><div class="box-label">${i + 1}</div>
        <div class="box-int">${BOX_INTERVAL_DAYS[i] === 0 ? 'od razu' : `${BOX_INTERVAL_DAYS[i]} d`}</div></div>`).join('')}</div>
      <p class="muted-text">Dobra odpowiedź przesuwa pytanie do następnego pudełka, więc wraca rzadziej. Błąd cofa je do pudełka 1, więc wraca od razu. Poznane pytania: ${seen}/${D.allIds.size}.</p>
    </section>`;
  view.innerHTML = html;
  view.querySelector('[data-start="review"]')?.addEventListener('click', () => startSimple('review', dueIds(D.allIds).slice(0, REVIEW_SESSION_MAX)));
}

// ---------- PROFIL ----------

function renderProfile() {
  const s = store.get();
  const st = currentStreak();
  const h = hearts();
  const srs = Object.entries(s.srs).filter(([id]) => D.allIds.has(id)).map(([, v]) => v);
  const seen = srs.reduce((a, x) => a + x.seen, 0);
  const correct = srs.reduce((a, x) => a + x.correct, 0);
  const lessonsDone = D.lessons.filter((l) => s.lessons[l.id]?.done).length;
  const exams = s.history.filter((x) => x.mode === 'exam').slice(0, 5);
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const ts = Date.now() - i * 86400000;
    days.push({ k: dayKey(ts), label: new Date(ts).toLocaleDateString('pl-PL', { weekday: 'short' }), xp: s.days[dayKey(ts)] || 0 });
  }
  const maxXp = Math.max(10, ...days.map((d) => d.xp));

  let html = statusBar() + '<h1 class="page-title">Profil</h1>';
  html += `<div class="stat-grid">
      <div class="stat-tile"><div class="stat-label">🔥 Streak</div><div class="stat-value">${st.count}</div><div class="stat-foot">rekord ${s.streak.best}</div></div>
      <div class="stat-tile"><div class="stat-label">⭐ XP</div><div class="stat-value">${s.xp}</div><div class="stat-foot">dziś ${s.days[dayKey()] || 0}</div></div>
      <div class="stat-tile"><div class="stat-label">📘 Lekcje</div><div class="stat-value">${lessonsDone}/${D.lessons.length}</div><div class="stat-foot">zaliczone</div></div>
      <div class="stat-tile"><div class="stat-label">🎯 Trafność</div><div class="stat-value">${seen ? Math.round((correct / seen) * 100) : 0}%</div><div class="stat-foot">${seen} odpowiedzi</div></div>
    </div>`;
  html += `<section class="mode-card"><h2>Serduszka</h2>
      <div class="hearts-row">${Array.from({ length: MAX_HEARTS }, (_, i) => `<span class="${i < h.count ? '' : 'empty'}">❤️</span>`).join('')}</div>
      <p class="muted-text">${h.nextIn ? `Następne serduszko za ${formatMinutes(h.nextIn)}.` : 'Komplet serduszek.'} Tracisz 1 za błąd w lekcjach, Szybkim quizie i Moich błędach. Po utracie wszystkich możesz grać dalej.</p></section>`;
  html += `<section class="mode-card"><h2>Ostatnie 7 dni</h2>
      <div class="week">${days.map((d) => `<div class="day"><div class="day-bar"><div style="height:${(d.xp / maxXp) * 100}%"></div></div><div class="day-xp">${d.xp || ''}</div><div class="day-label">${esc(d.label)}</div></div>`).join('')}</div></section>`;
  if (exams.length) {
    html += `<section class="mode-card"><h2>Próbne egzaminy</h2><ul class="plan">${exams.map((e) => `<li><span>${new Date(e.at).toLocaleString('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span><span><strong>${e.percent}%</strong> · ${e.correct}/${e.total}</span></li>`).join('')}</ul></section>`;
  }
  html += `<section class="mode-card"><h2>Ustawienia</h2>
      ${store.isPersistent() ? '' : '<p class="warn-text">⚠️ Przeglądarka blokuje zapis (np. tryb prywatny). Postęp zniknie po zamknięciu karty – użyj eksportu.</p>'}
      <button class="btn btn-ghost btn-block" data-act="export">⬇️ Eksportuj postęp do pliku</button>
      <label class="btn btn-ghost btn-block file-btn">⬆️ Importuj postęp z pliku<input type="file" accept="application/json,.json" data-act="import" hidden></label>
      <button class="btn btn-danger-ghost btn-block" data-act="reset">🗑️ Resetuj postęp (${esc(activeExam.name)})</button>
      <button class="btn btn-ghost btn-block" data-switch>⇄ Zmień egzamin</button>
    </section>
    <section class="mode-card about"><h2>O apce</h2>
      <p>${esc(D.config.exam)}</p>
      <p class="muted-text">${D.lessons.length} lekcji · ${D.questions.length} pytań · ${D.exam.length} pytań egzaminacyjnych${D.lessons.length || D.questions.length ? ' · źródła (notatki/' + esc(activeExam.id) + '):' : ''} ${[...new Set([...D.lessons, ...D.questions].map((x) => x.source))].map(esc).join(', ')}</p>
      <p class="muted-text">Na iPhonie: Safari → Udostępnij → „Do ekranu początkowego”. Na Androidzie: Chrome → ⋮ → „Dodaj do ekranu głównego”.</p>
    </section>`;
  view.innerHTML = html;

  view.querySelector('[data-act="export"]').addEventListener('click', () => {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${activeExam.id}-postep-${dayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('Zapisano plik z postępem');
  });
  view.querySelector('[data-act="import"]').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      store.importJSON(await f.text());
      toast('✅ Zaimportowano postęp');
      renderProfile();
    } catch (err) {
      toast('❌ ' + err.message);
    }
  });
  view.querySelector('[data-act="reset"]').addEventListener('click', () => {
    if (confirm(`Na pewno usunąć cały postęp ${activeExam.name} (XP, streak, lekcje, powtórki)?`) && confirm('To nieodwracalne. Kontynuować?')) {
      store.reset();
      toast('Postęp wyczyszczony');
      renderProfile();
    }
  });
}

// ---------- GRY ----------

function renderGamesTab() {
  renderGames({
    D,
    view,
    statusBar,
    openOverlay,
    closeOverlay: () => closeOverlay(),
    setSession: (s) => { activeSession = s; },
  });
}

const RENDER = { lessons: renderLessons, quiz: renderQuiz, exam: renderFinal, games: renderGamesTab, review: renderReview, profile: renderProfile };

init();
