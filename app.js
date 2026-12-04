// FORMA 30 — app logic (vanilla JS, data in localStorage)
Object.assign(I18N.tr, { weighIn: 'Haftalık tartı', weighDue: 'Haftalık tartı zamanı! ⚖️', weighDueD: 'Sabah, kahvaltıdan önce tartılırsan en doğru sonucu alırsın.', weighNext: 'Sonraki tartı: {d}', change: 'Değişim', week: '{n}. hafta', record: 'Kaydet', noData: 'Henüz kayıt yok', bmiNow: 'Güncel BMI', goal: 'Hedef' });
Object.assign(I18N.ru, { weighIn: 'Еженедельное взвешивание', weighDue: 'Пора взвеситься! ⚖️', weighDueD: 'Взвешивайся утром до завтрака — так результат точнее.', weighNext: 'Следующее взвешивание: {d}', change: 'Изменение', week: 'Неделя {n}', record: 'Записать', noData: 'Записей пока нет', bmiNow: 'Текущий ИМТ', goal: 'Цель' });
Object.assign(I18N.ka, { weighIn: 'კვირის აწონვა', weighDue: 'აწონვის დროა! ⚖️', weighDueD: 'აიწონე დილით, საუზმემდე — ასე შედეგი უფრო ზუსტია.', weighNext: 'შემდეგი აწონვა: {d}', change: 'ცვლილება', week: '{n}-ე კვირა', record: 'ჩაწერა', noData: 'ჩანაწერები ჯერ არ არის', bmiNow: 'მიმდინარე BMI', goal: 'მიზანი' });

const KEY = 'forma30.v1';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
let S = load();
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
if (!S.lang) { const n = (navigator.language || '').slice(0, 2); S.lang = n === 'ka' ? 'ka' : n === 'ru' ? 'ru' : 'tr'; }
S.wlog = S.wlog || [];

const T = () => I18N[S.lang];
const t = (k, v) => { let s = k.split('.').reduce((o, p) => o && o[p], T()); if (s == null) s = k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
const exName = id => EXERCISES[id].n[S.lang];
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const addDays = (a, n) => { const d = new Date(a + 'T12:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const fmtDate = s => new Date(s + 'T12:00').toLocaleDateString({ tr: 'tr-TR', ru: 'ru-RU', ka: 'ka-GE' }[S.lang], { day: 'numeric', month: 'short' });
const r1 = x => Math.round(x * 10) / 10;

// ---------- BMI & program ----------
const bmiOf = (kg, cm) => kg / Math.pow(cm / 100, 2);
function bmiCat(b) { return b < 18.5 ? 'under' : b < 25 ? 'normal' : b < 30 ? 'over' : b < 35 ? 'ob1' : b < 40 ? 'ob2' : 'ob3'; }
const CAT_COLOR = { under: '#5ab8ff', normal: '#b6f23b', over: '#ffd23f', ob1: '#ff9a3c', ob2: '#ff6242', ob3: '#ff3d6e' };
function curWeight() { return S.wlog.length ? S.wlog[S.wlog.length - 1].kg : S.p.w; }

function planFor(p) {
  const b = bmiOf(p.w, p.h);
  let track = b < 18.5 ? 'build' : b < 25 ? 'fit' : b < 30 ? 'burn' : 'gentle';
  let mult = [0.7, 1, 1.3][p.lv], noJump = track === 'gentle';
  const notes = [];
  if (b < 18.5 && p.age >= 18) notes.push('under');
  if (b >= 30) notes.push('obese');
  if (p.age >= 65) { track = 'gentle'; mult *= 0.75; noJump = true; notes.push('age'); }
  else if (p.age >= 55) { mult *= 0.85; if (!noJump) { noJump = true; notes.push('age'); } }
  else if (p.age >= 45) mult *= 0.9;
  if (p.age < 18) { mult *= 0.85; notes.push('young'); }
  return { track, mult: r1(mult), noJump, notes, bmi: b };
}

const TRACKS = {
  gentle: { rest: 30, rounds: [2, 2, 3], T: { A: ['squat', 'calf', 'sidelift', 'bridge', 'march'], B: ['kneepush', 'birddog', 'superman', 'bridge', 'march'], C: ['march', 'squat', 'kneepush', 'sidelift', 'birddog', 'calf'] } },
  burn: { rest: 25, rounds: [2, 3, 3], T: { A: ['jack', 'squat', 'lunge', 'bridge', 'highknee', 'calf'], B: ['pushup', 'plank', 'crunch', 'climber', 'superman'], C: ['jack', 'squat', 'pushup', 'climber', 'lunge', 'plank'] } },
  fit: { rest: 20, rounds: [2, 3, 3], T: { A: ['jumpsquat', 'lunge', 'squat', 'bridge', 'highknee', 'calf'], B: ['pushup', 'plank', 'climber', 'crunch', 'superman', 'birddog'], C: ['burpee', 'jack', 'squat', 'pushup', 'climber', 'plank'] } },
  build: { rest: 40, rounds: [3, 3, 4], T: { A: ['squat', 'lunge', 'bridge', 'calf', 'sidelift'], B: ['pushup', 'plank', 'superman', 'birddog', 'crunch'], C: ['squat', 'pushup', 'lunge', 'plank', 'bridge'] } }
};
const NOJ = { jack: 'march', highknee: 'march', jumpsquat: 'squat', burpee: 'squat', climber: 'plank' };
const PATTERN = 'ABCABCR';
const dayKey = d => PATTERN[(d - 1) % 7];

function buildDay(ch, d) {
  const key = dayKey(d), tr = TRACKS[ch.track];
  const prog = 1 + 0.6 * (d - 1) / 29;
  const sub = id => {
    if (ch.noJump && EXERCISES[id].impact) id = NOJ[id] || id;
    if (id === 'pushup' && (ch.lv === 0 || ch.track === 'gentle' || (ch.sex === 'f' && ch.lv < 2))) id = 'kneepush';
    return id;
  };
  const amt = (id, m = 1) => {
    const e = EXERCISES[id], v = e.base * ch.mult * prog * m;
    return e.type === 'time' ? Math.max(15, Math.round(v / 5) * 5) : Math.max(4, Math.round(v));
  };
  const blocks = [];
  const warm = ['march', 'armcircle'];
  if (!ch.noJump && ch.track === 'fit') warm.push('jack');
  blocks.push({ name: 'warmup', rest: 8, rounds: 1, items: warm.map(id => ({ id, amt: Math.round(EXERCISES[id].base * (id === 'jack' ? 0.7 : 1) / 5) * 5 })) });
  let main, rounds = tr.rounds[d <= 10 ? 0 : d <= 20 ? 1 : 2];
  if (key === 'R') { main = ['march', 'birddog', 'bridge', 'sidelift']; rounds = 1; }
  else main = [...new Set(tr.T[key].map(sub))];
  blocks.push({ name: 'workout', rest: tr.rest, rounds, items: main.map(id => ({ id, amt: amt(id, key === 'R' ? 0.8 : 1) })) });
  // focus finisher: rotate through the chosen areas' best exercises
  const areas = (ch.focus && ch.focus.length) ? ch.focus : [];
  if (areas.length) {
    const picks = [];
    const n = key === 'R' ? 1 : 2;
    for (let i = 0; picks.length < n && i < 12; i++) {
      const area = areas[(d + i) % areas.length];
      const pool = FOCUS_POOL[area].map(sub).filter(id => !(ch.noJump && EXERCISES[id].impact));
      const id = pool[(Math.floor((d - 1) / areas.length) + i) % pool.length];
      if (!picks.includes(id) && !main.includes(id)) picks.push(id);
    }
    if (picks.length) blocks.push({ name: 'focusBlock', rest: tr.rest, rounds: key === 'R' ? 1 : 2, items: picks.map(id => ({ id, amt: amt(id) })) });
  }
  blocks.push({ name: 'cooldown', rest: 5, rounds: 1, items: [{ id: 'fold', amt: 30 }] });
  return { key, blocks };
}
function exSeconds(it) { const e = EXERCISES[it.id]; return e.type === 'time' ? it.amt : it.amt * e.tempo * (e.side ? 2 : 1); }
function flatten(plan) {
  const steps = [];
  for (const b of plan.blocks) for (let r = 1; r <= b.rounds; r++) b.items.forEach((it, i) => {
    if (steps.length) steps.push({ rest: true, sec: (i === 0 && r > 1) ? b.rest + 15 : b.rest });
    steps.push({ ...it, block: b.name, round: r, rounds: b.rounds });
  });
  return steps;
}
function estimate(plan, kg) {
  let sec = 0, kcal = 0;
  for (const s of flatten(plan)) {
    const d = s.rest ? s.sec : exSeconds(s);
    sec += d; kcal += (s.rest ? 1.5 : EXERCISES[s.id].met) * kg * d / 3600;
  }
  return { min: Math.round(sec / 60), kcal: Math.round(kcal) };
}
const amtText = it => { const e = EXERCISES[it.id]; return (e.type === 'time' ? t('sec', { n: it.amt }) : t('reps', { n: it.amt })) + (e.side ? ' · ' + t('perSide') : ''); };

// ---------- progress helpers ----------
function curDay() { const ch = S.ch; if (!ch) return 1; for (let d = 1; d <= 30; d++) if (!ch.done[d]) return d; return 31; }
function doneToday() { return S.ch && Object.values(S.ch.done).some(x => x.date === today()); }
function streak() {
  const dates = new Set(Object.values(S.ch?.done || {}).map(x => x.date));
  let s = 0, d = today();
  if (!dates.has(d)) d = addDays(d, -1);
  while (dates.has(d)) { s++; d = addDays(d, -1); }
  return s;
}
const lastWeigh = () => S.wlog.length ? S.wlog[S.wlog.length - 1] : null;
const weighDue = () => { const l = lastWeigh(); return !l || dayDiff(l.d, today()) >= 7; };

// ---------- UI helpers ----------
function h(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
function figInto(el, id, opts) { return FIG.mount(el, EXERCISES[id], opts); }
function mountFigs(root) { root.querySelectorAll('[data-fig]').forEach((el, i) => figInto(el, el.dataset.fig, { phase: (i * 0.37) % 1 })); }
function toast(msg) { const e = h(`<div class="toast">${msg}</div>`); document.body.appendChild(e); setTimeout(() => e.remove(), 2200); }
function setTheme() { document.documentElement.dataset.sex = S.p?.sex || 'f'; document.documentElement.lang = S.lang; }
const langSwitch = () => `<div class="langs">${['ka', 'tr', 'ru'].map(l => `<button class="lang ${S.lang === l ? 'on' : ''}" data-lang="${l}">${{ ka: 'ქარ', tr: 'TR', ru: 'РУ' }[l]}</button>`).join('')}</div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b) { S.lang = b.dataset.lang; save(); render(); }
});

function gauge(b) {
  const pos = Math.max(0, Math.min(100, (b - 15) / 25 * 100));
  const seg = [[15, 18.5, 'under'], [18.5, 25, 'normal'], [25, 30, 'over'], [30, 35, 'ob1'], [35, 40, 'ob2']];
  return `<div class="gauge">${seg.map(([a, z, c]) => `<i style="flex:${z - a};background:${CAT_COLOR[c]}"></i>`).join('')}<b style="left:${pos}%"></b></div>
  <div class="gauge-l"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>35</span><span>40</span></div>`;
}
function bmiBlock(kg, cm) {
  const b = bmiOf(kg, cm), c = bmiCat(b), m = cm / 100;
  const lo = r1(18.5 * m * m), hi = r1(24.9 * m * m);
  const diff = kg > hi ? t('toLose', { x: r1(kg - hi) }) : kg < lo ? t('toGain', { x: r1(lo - kg) }) : t('inRange');
  return `<div class="bmi">
    <div class="bmi-top"><div><div class="lbl">${t('bmi')}</div><div class="bmi-n">${b.toFixed(1)}</div></div>
    <span class="pill" style="--c:${CAT_COLOR[c]}">${t('cats.' + c)}</span></div>
    ${gauge(b)}
    <p class="muted">${t('range', { a: lo, b: hi })} · <b>${diff}</b></p></div>`;
}

// ---------- views ----------
function render() {
  setTheme();
  document.title = 'FORMA 30';
  if (!S.p) return viewSetup();
  ensureGoal();
  const r = location.hash.slice(1).split('/');
  if (r[0] === 'goal') return viewGoal();
  if (!S.ch) return viewResult();
  if (r[0] === 'lib') return viewLib(r[1]);
  if (r[0] === 'me') return viewMe();
  if (r[0] === 'day') return viewDay(+r[1]);
  return viewHome();
}
window.addEventListener('hashchange', render);

function shell(inner, tab) {
  app.innerHTML = `<header class="top"><div class="brand">FORMA<span>30</span></div>${langSwitch()}</header>
  <main class="page">${inner}</main>
  <nav class="tabs">
    <a href="#" class="${tab === 'home' ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>${t('home')}</a>
    <a href="#goal" class="${tab === 'goal' ? 'on' : ''}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>${t('goalTab')}</a>
    <a href="#lib" class="${tab === 'lib' ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M6 4v16M18 4v16M2 8v8M22 8v8M6 12h12"/></svg>${t('library')}</a>
    <a href="#me" class="${tab === 'me' ? 'on' : ''}"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>${t('profile')}</a>
  </nav>`;
  mountFigs(app);
  window.scrollTo(0, 0);
}

// --- setup (first run & profile edit) ---
function profileForm(p, btn) {
  const focus = p.focus || REC_FOCUS[p.sex || 'f'];
  return `<form id="pf" class="form" novalidate>
    <div class="sexpick">
      <label class="sexcard f"><input type="radio" name="sex" value="f" ${p.sex !== 'm' ? 'checked' : ''}><span class="sym">♀</span><span>${t('female')}</span></label>
      <label class="sexcard m"><input type="radio" name="sex" value="m" ${p.sex === 'm' ? 'checked' : ''}><span class="sym">♂</span><span>${t('male')}</span></label>
    </div>
    <div class="nums">
      <label><span>${t('age')}</span><input name="age" type="number" inputmode="numeric" min="12" max="90" value="${p.age || ''}" placeholder="30"></label>
      <label><span>${t('height')}</span><input name="h" type="number" inputmode="numeric" min="120" max="230" value="${p.h || ''}" placeholder="170"></label>
      <label><span>${t('weight')}</span><input name="w" type="number" inputmode="decimal" step="0.1" min="30" max="250" value="${p.w || ''}" placeholder="70"></label>
    </div>
    <div class="fld"><div class="lbl">${t('level')}</div><div class="seg">
      ${t('lv').map((x, i) => `<label><input type="radio" name="lv" value="${i}" ${(p.lv ?? 0) === i ? 'checked' : ''}><span><b>${'▮'.repeat(i + 1)}${'▯'.repeat(2 - i)}</b>${x}</span></label>`).join('')}
    </div></div>
    <div class="fld"><div class="lbl">${t('focus')} <small>· ${t('focusHint')}</small></div>
      <p class="rec" id="rec">${t(p.sex === 'm' ? 'recM' : 'recF')}</p>
      <div class="chips">${AREAS.map(a => `<label class="chip"><input type="checkbox" name="focus" value="${a}" ${focus.includes(a) ? 'checked' : ''}><span>${AREA_ICON[a]} ${t('areas.' + a)}</span></label>`).join('')}</div>
    </div>
    <p class="err" id="err"></p>
    <button class="btn big">${btn}</button>
  </form>`;
}
function wireForm(onOk) {
  const f = $('#pf');
  let touched = false;
  f.querySelectorAll('[name=focus]').forEach(c => c.addEventListener('change', () => {
    touched = true;
    const on = [...f.querySelectorAll('[name=focus]:checked')];
    if (on.length > 3) { c.checked = false; toast(t('focusHint')); }
  }));
  f.querySelectorAll('[name=sex]').forEach(r => r.addEventListener('change', () => {
    document.documentElement.dataset.sex = r.value;
    $('#rec').textContent = t(r.value === 'm' ? 'recM' : 'recF');
    if (!touched) f.querySelectorAll('[name=focus]').forEach(c => c.checked = REC_FOCUS[r.value].includes(c.value));
  }));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(f);
    const p = { sex: fd.get('sex'), age: +fd.get('age'), h: +fd.get('h'), w: +String(fd.get('w')).replace(',', '.'), lv: +fd.get('lv'), focus: fd.getAll('focus') };
    if (!(p.age >= 12 && p.age <= 90 && p.h >= 120 && p.h <= 230 && p.w >= 30 && p.w <= 250)) { $('#err').textContent = t('invalid'); return; }
    onOk(p);
  });
}
function viewSetup() {
  app.innerHTML = `<div class="hero">
    <header class="top"><div class="brand">FORMA<span>30</span></div>${langSwitch()}</header>
    <div class="hero-in"><div class="hero-fig" data-fig="jack"></div>
      <h1>${t('welcome')}</h1><p>${t('welcomeD')}</p></div></div>
    <main class="page">${profileForm(S.draft || {}, t('calc'))}<p class="disc">${t('disclaimer')}</p></main>`;
  mountFigs(app);
  wireForm(p => { S.p = p; S.wlog = [{ d: today(), kg: p.w }]; delete S.draft; save(); location.hash = ''; render(); });
}

function viewResult() {
  const p = S.p, pl = planFor(p), tr = t('tracks.' + pl.track);
  const ch = { track: pl.track, mult: pl.mult, noJump: pl.noJump, lv: p.lv, sex: p.sex, focus: p.focus };
  const d1 = buildDay(ch, 1), est = estimate(d1, p.w);
  app.innerHTML = `<header class="top"><div class="brand">FORMA<span>30</span></div>${langSwitch()}</header>
  <main class="page">
    <section class="card">${bmiBlock(p.w, p.h)}<p class="muted small">${t('bmiNote')}</p></section>
    <section class="card track">
      <div class="lbl">${t('program')}${S.nextLvl ? ' · ' + t('levelN', { n: S.nextLvl }) : ''}</div>
      <h2>${tr[0]}</h2><p>${tr[1]}</p>
      <div class="kv"><span>⏱ ~${est.min} ${t('min')}</span><span>🔥 ~${est.kcal} ${t('kcal')}</span>${pl.noJump ? `<span>🦶 ${t('noJump')}</span>` : ''}</div>
      ${(p.focus || []).length ? `<div class="chips static">${p.focus.map(a => `<span class="chip on"><span>${AREA_ICON[a]} ${t('areas.' + a)}</span></span>`).join('')}</div>` : ''}
      <p class="tipline">${t(p.sex === 'm' ? 'sexTipM' : 'sexTipF')}</p>
      ${pl.notes.map(n => `<p class="note">${t('notes.' + n)}</p>`).join('')}
    </section>
    <div class="previewrow">${d1.blocks[1].items.slice(0, 4).map(it => `<div class="mini" data-fig="${it.id}"></div>`).join('')}</div>
    <button class="btn big" id="go">${t('startCh')}</button>
    <button class="btn ghost" id="back">← ${t('edit')}</button>
  </main>`;
  mountFigs(app);
  $('#go').onclick = () => {
    const lvl = S.nextLvl || 1;
    S.ch = { ...ch, mult: r1(Math.min(2.2, ch.mult * Math.pow(1.15, lvl - 1))), lvl, start: today(), done: {} };
    delete S.nextLvl; save(); location.hash = ''; render(); checkAch();
  };
  $('#back').onclick = () => { S.draft = S.p; delete S.p; save(); render(); };
}

// --- home ---
function weighCard(compact) {
  const due = weighDue(), l = lastWeigh();
  if (!due && compact) return `<div class="wmini"><span>⚖️ ${l.kg} kg</span><span class="muted">${t('weighNext', { d: fmtDate(addDays(l.d, 7)) })}</span></div>`;
  return `<section class="card weigh ${due ? 'due' : ''}">
    <div class="lbl">${t('weighIn')}</div>
    ${due ? `<h3>${t('weighDue')}</h3><p class="muted small">${t('weighDueD')}</p>` : ''}
    <form class="wform"><input name="kg" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="${curWeight()}" required><span>kg</span><button class="btn">${t('record')}</button></form>
  </section>`;
}
function wireWeigh(root = app) {
  root.querySelectorAll('.wform').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const kg = r1(+String(new FormData(f).get('kg')).replace(',', '.'));
    if (!(kg >= 30 && kg <= 250)) return toast(t('invalid'));
    const d = today();
    S.wlog = S.wlog.filter(x => x.d !== d); S.wlog.push({ d, kg }); S.wlog.sort((a, b) => a.d < b.d ? -1 : 1);
    S.p.w = kg; save(); toast(t('saved')); render(); checkAch();
  }));
}

function viewHome() {
  const ch = S.ch, d = Math.min(curDay(), 30), finished = curDay() > 30;
  const plan = buildDay(ch, d), est = estimate(plan, curWeight());
  const total = Object.values(ch.done).reduce((a, x) => ({ k: a.k + x.kcal, s: a.s + x.sec }), { k: 0, s: 0 });
  const nDone = Object.keys(ch.done).length;
  const items = plan.blocks.filter(b => b.name !== 'warmup' && b.name !== 'cooldown').flatMap(b => b.items);
  const todayDone = doneToday() && !finished;
  shell(`
  <section class="dayhero">
    <div class="dh-l"><div class="lbl">${t('day')}</div><div class="big-n">${String(finished ? 30 : d).padStart(2, '0')}<small>/30</small></div>
      <div class="bar30">${Array.from({ length: 30 }, (_, i) => `<i class="${ch.done[i + 1] ? 'ok' : ''} ${i + 1 === d && !finished ? 'cur' : ''}"></i>`).join('')}</div></div>
    <div class="dh-r"><div class="stat"><b>${streak()}</b><span>🔥 ${t('streak')}</span></div><div class="stat"><b>${Math.round(total.k)}</b><span>${t('totalKcal')}</span></div></div>
  </section>
  ${goalMini()}
  ${weighDue() ? weighCard() : ''}
  ${finished ? `<section class="card center"><div class="medal">🏆</div><h2>${t('chDone')}</h2><p class="muted">${t('nextLevelD')}</p><button class="btn big" id="nextlvl">${t('nextLevel', { n: (ch.lvl || 1) + 1 })}</button></section>` : `
  <section class="card today ${todayDone ? 'dim' : ''}">
    <div class="lbl">${t('today')} · ${t('dayN', { n: d })}</div>
    <h2>${t('titles.' + plan.key)}</h2>
    ${todayDone ? `<p class="okline">✅ ${t('allDone')}</p>` : ''}
    <div class="kv"><span>⏱ ~${est.min} ${t('min')}</span><span>🔥 ~${est.kcal} ${t('kcal')}</span><span>${t('exCount', { n: items.length })}</span></div>
    <div class="strip">${items.map(it => `<div class="sitem"><div class="mini" data-fig="${it.id}"></div><span>${exName(it.id)}</span></div>`).join('')}</div>
    <a class="btn big" href="#day/${d}">${t('start')} →</a>
  </section>`}
  ${habitsCard()}
  <section class="card">${weekSummary()}</section>
  <section class="card">
    <div class="lbl">${t('daysDone')}: ${nDone}/30${(ch.lvl || 1) > 1 ? ' · ' + t('levelN', { n: ch.lvl }) : ''}</div>
    <div class="cal">${Array.from({ length: 30 }, (_, i) => { const n = i + 1, k = dayKey(n); return `<a href="#day/${n}" class="c ${ch.done[n] ? 'ok' : ''} ${n === d && !finished ? 'cur' : ''} ${k === 'R' ? 'rest' : ''}"><b>${n}</b><span>${ch.done[n] ? '✓' : { A: '🦵', B: '💪', C: '🔥', R: '🌿' }[k]}</span></a>`; }).join('')}</div>
  </section>
  ${!weighDue() ? weighCard(true) : ''}
  <p class="muted center small">${t('reminder')}</p>`, 'home');
  wireWeigh();
  wireHabits(viewHome);
  const nb = $('#nextlvl'); if (nb) nb.onclick = nextLevel;
}
function goalMini() {
  if (!S.goal) return '';
  const gp = goalProgress(), keep = goalDir() === 'keep';
  return `<a class="gmini" href="#goal"><div class="gmt"><span>🎯 ${t('goalMini', { g: S.goal.kg })}</span><b>${keep ? (gp.reached && goalBase() !== 'keep' ? '👑' : '🛡️ ' + t('keepMode')) : t('kgLeft', { x: gp.left })}</b></div><div class="gbar sm"><i style="width:${Math.round(gp.pct * 100)}%"></i></div><small>🍽 ${nutrition().target} ${t('kcal')} · 💧 ${nutrition().waterL} L · 👣 ${nutrition().steps.toLocaleString()}</small></a>`;
}

function viewDay(d) {
  if (!(d >= 1 && d <= 30)) { location.hash = ''; return; }
  const plan = buildDay(S.ch, d), est = estimate(plan, curWeight());
  shell(`<a href="#" class="back">← ${t('home')}</a>
  <section class="dayhead"><div class="lbl">${t('dayN', { n: d })}${S.ch.done[d] ? ' · ✅ ' + t('completed') : ''}</div><h1>${t('titles.' + plan.key)}</h1>
  <div class="kv"><span>⏱ ~${est.min} ${t('min')}</span><span>🔥 ~${est.kcal} ${t('kcal')}</span></div></section>
  ${plan.blocks.map(b => `<section class="block"><div class="bh"><h3>${t(b.name)}</h3>${b.rounds > 1 ? `<span class="pill sm">× ${t('rounds', { n: b.rounds })}</span>` : ''}</div>
    ${b.items.map(it => `<a class="exrow" href="#lib/${it.id}"><div class="mini" data-fig="${it.id}"></div><div><b>${exName(it.id)}</b><span>${amtText(it)}</span></div><i>›</i></a>`).join('')}</section>`).join('')}
  <div class="sticky"><button class="btn big" id="go">▶ ${S.ch.done[d] ? t('repDay') : t('start')}</button></div>`, 'home');
  $('#go').onclick = () => play(d);
}

// --- library ---
function viewLib(id) {
  if (id && EXERCISES[id]) {
    const e = EXERCISES[id];
    shell(`<a href="javascript:history.back()" class="back">←</a>
    <section class="detail"><div class="bigfig" data-fig="${id}"></div>
    <h1>${exName(id)}</h1>
    <div class="chips static">${TAGS[id].map(a => `<span class="chip on"><span>${AREA_ICON[a]} ${t('areas.' + a)}</span></span>`).join('')}${e.impact ? '' : `<span class="chip"><span>🦶 ${t('noJump')}</span></span>`}</div>
    <h3>${t('howTo')}</h3><p>${e.d[S.lang]}</p>
    <div class="tipbox"><b>💡 ${t('tip')}</b><p>${e.tip[S.lang]}</p></div></section>`, 'lib');
    return;
  }
  const filt = S.libf || 'all';
  const ids = Object.keys(EXERCISES).filter(k => filt === 'all' || TAGS[k].includes(filt));
  shell(`<h1 class="ttl">${t('fullBody')}</h1>
  <div class="chips scroll">${['all', ...AREAS].map(a => `<button class="chip ${filt === a ? 'on' : ''}" data-f="${a}"><span>${a === 'all' ? t('all') : AREA_ICON[a] + ' ' + t('areas.' + a)}</span></button>`).join('')}</div>
  <div class="grid">${ids.map(k => `<a class="tile" href="#lib/${k}"><div class="mini" data-fig="${k}"></div><b>${exName(k)}</b><span>${TAGS[k].map(a => AREA_ICON[a]).join(' ')}</span></a>`).join('')}</div>`, 'lib');
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { S.libf = b.dataset.f; save(); viewLib(); });
}

// --- profile ---
function weightChart() {
  const L = S.wlog;
  if (L.length < 2) return `<p class="muted small">${L.length ? L[0].kg + ' kg · ' + fmtDate(L[0].d) : t('noData')}</p>`;
  const m = S.p.h / 100, lo = 18.5 * m * m, hi = 24.9 * m * m;
  const ks = L.map(x => x.kg), mn = Math.min(...ks) - 1.5, mx = Math.max(...ks) + 1.5;
  const W = 320, H = 140, px = i => 24 + i * (W - 40) / (L.length - 1), py = k => 10 + (mx - k) / (mx - mn) * (H - 30);
  const band = [Math.min(mx, hi), Math.max(mn, lo)];
  const pts = L.map((x, i) => `${px(i).toFixed(1)},${py(x.kg).toFixed(1)}`).join(' ');
  return `<svg class="wchart" viewBox="0 0 ${W} ${H}">
    ${band[0] > band[1] ? `<rect x="16" width="${W - 24}" y="${py(band[0])}" height="${py(band[1]) - py(band[0])}" class="band"/>` : ''}
    <polyline points="${pts}" class="wl"/>
    ${L.map((x, i) => `<circle cx="${px(i)}" cy="${py(x.kg)}" r="4" class="wd"/>${(i === 0 || i === L.length - 1 || L.length <= 8) ? `<text x="${px(i)}" y="${py(x.kg) - 9}" text-anchor="middle">${x.kg}</text><text x="${px(i)}" y="${H - 4}" text-anchor="middle" class="dl">${fmtDate(x.d)}</text>` : ''}`).join('')}
  </svg>`;
}
function viewMe() {
  const L = S.wlog, first = L[0], last = lastWeigh();
  const ch = last && first ? r1(last.kg - first.kg) : 0;
  const nb = bmiOf(curWeight(), S.p.h);
  shell(`<h1 class="ttl">${t('profile')}</h1>
  <section class="card"><div class="lbl">${t('weightLog')}</div>
    <div class="wstats"><div><span>${t('start0')}</span><b>${first ? first.kg : '–'}</b></div><div><span>${t('now')}</span><b>${curWeight()}</b></div>
    <div><span>${t('change')}</span><b class="${ch < 0 ? 'down' : ch > 0 ? 'up' : ''}">${ch > 0 ? '+' : ''}${ch}</b></div><div><span>${t('bmiNow')}</span><b style="color:${CAT_COLOR[bmiCat(nb)]}">${nb.toFixed(1)}</b></div></div>
    ${weightChart()}
    ${last && !weighDue() ? `<p class="muted small">${t('weighNext', { d: fmtDate(addDays(last.d, 7)) })}</p>` : ''}
  </section>
  ${weighCard()}
  <section class="card">${bmiBlock(curWeight(), S.p.h)}</section>
  <section class="card"><div class="lbl">${t('edit')}</div>${profileForm(S.p, t('save'))}</section>
  ${settingsCard()}
  <section class="card"><button class="btn" id="newch">${t('newCh')}</button><button class="btn ghost danger" id="reset">${t('reset')}</button></section>
  <p class="disc">${t('disclaimer')}</p>`, 'me');
  wireWeigh();
  wireForm(p => {
    const wChanged = p.w !== S.p.w;
    S.p = p;
    if (wChanged) { S.wlog = S.wlog.filter(x => x.d !== today()); S.wlog.push({ d: today(), kg: p.w }); }
    if (S.ch) { S.ch.focus = p.focus; S.ch.sex = p.sex; S.ch.lv = p.lv; }
    save(); toast(t('saved')); render();
  });
  $('#newch').onclick = newChallenge;
  wireSettings();
  $('#reset').onclick = () => { if (confirm(t('resetQ'))) { const l = S.lang; S = { lang: l, wlog: [] }; save(); location.hash = ''; render(); } };
}
function archiveCh() {
  if (!S.ch) return;
  const log = Object.values(S.ch.done);
  if (log.length) (S.hist = S.hist || []).push({ lvl: S.ch.lvl || 1, start: S.ch.start, log });
  delete S.ch;
}
function newChallenge() { if (!confirm(t('newChQ'))) return; archiveCh(); save(); location.hash = ''; render(); }
function nextLevel() { const n = (S.ch?.lvl || 1) + 1; archiveCh(); S.nextLvl = n; save(); location.hash = ''; render(); }

// ---------- player ----------
let AC;
function beep(f = 880, dur = 0.12, vol = 0.25) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(vol, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
    o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + dur);
  } catch {}
}
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };
let wake;
async function keepAwake(on) { try { if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); else if (wake) { await wake.release(); wake = null; } } catch {} }

function play(d) {
  const plan = buildDay(S.ch, d), steps = [{ rest: true, sec: 5, ready: true }, ...flatten(plan)];
  const exSteps = steps.filter(s => !s.rest);
  const kg = curWeight();
  let i = 0, left = 0, paused = false, last = performance.now(), fig = null, tick, kcal = 0, sec = 0, startT = Date.now();
  keepAwake(true);
  const ov = h(`<div class="player"></div>`); document.body.appendChild(ov); document.body.classList.add('noscroll');
  const close = () => { clearInterval(tick); fig && fig.destroy(); ov.remove(); document.body.classList.remove('noscroll'); keepAwake(false); };
  const nextEx = from => steps.slice(from + 1).find(s => !s.rest);
  const exIndex = s => exSteps.indexOf(s) + 1;

  function show() {
    fig && fig.destroy(); fig = null;
    const s = steps[i];
    if (!s) return finish();
    const prog = `<div class="pbar"><i style="width:${(exIndex(steps.slice(0, i + 1).filter(x => !x.rest).pop()) || 0) / exSteps.length * 100}%"></i></div>`;
    const topbar = `<div class="ptop"><button class="x" id="quit">✕</button>${prog}<span class="pcount">${exIndex(s.rest ? nextEx(i) : s)}/${exSteps.length}</span></div>`;
    if (s.rest) {
      const n = nextEx(i); left = s.sec;
      ov.innerHTML = `${topbar}<div class="prest">
        <div class="lbl">${s.ready ? t('getReady') : t('rest')}</div>
        <div class="ring" id="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="rt"/><circle cx="60" cy="60" r="52" class="rp" id="rp"/></svg><b id="cd">${left}</b></div>
        <div class="pbtns"><button class="btn ghost" id="add">${t('add20')}</button><button class="btn" id="skip">${t('skip')} ⏭</button></div>
        <div class="upnext"><div class="lbl">${t('next')}</div><div class="unrow"><div class="mini" id="nf"></div><div><b>${exName(n.id)}</b><span>${amtText(n)}</span><small>${t(n.block)}${n.rounds > 1 ? ' · ' + t('round', { a: n.round, b: n.rounds }) : ''}</small></div></div></div></div>`;
      fig = figInto($('#nf', ov), n.id);
      say((s.ready ? t('getReady') : t('rest')) + '. ' + t('next') + ': ' + exName(n.id) + ', ' + amtText(n));
      $('#add', ov).onclick = () => { left += 20; s.sec += 20; };
      $('#skip', ov).onclick = () => advance();
    } else {
      const e = EXERCISES[s.id], timed = e.type === 'time';
      left = timed ? s.amt : 0;
      ov.innerHTML = `${topbar}<div class="pex">
        <div class="pblock">${t(s.block)}${s.rounds > 1 ? ' · ' + t('round', { a: s.round, b: s.rounds }) : ''}</div>
        <div class="stage" id="stage"></div>
        <h2>${exName(s.id)}</h2>
        ${timed ? `<div class="bigtime" id="cd">${fmtT(left)}</div>` : `<div class="bigreps">×${s.amt}${e.side ? `<small>${t('perSide')}</small>` : ''}</div><div class="pace"><span id="pc">0</span> / ${s.amt * (e.side ? 2 : 1)} · ${t('paceHint')}</div>`}
        <details class="how"><summary>${t('howTo')}</summary><p>${e.d[S.lang]}</p><p class="muted">💡 ${e.tip[S.lang]}</p></details>
        <div class="pbtns"><button class="btn ghost" id="pause">⏸ ${t('pause')}</button>${timed ? `<button class="btn" id="skip">${t('skip')} ⏭</button>` : `<button class="btn go" id="done">${t('done')}</button>`}</div></div>`;
      const target = s.amt * (e.side ? 2 : 1);
      fig = figInto($('#stage', ov), s.id, { onCycle: c => { const pc = $('#pc', ov); if (pc) { pc.textContent = Math.min(c, target); if (c === target) { beep(1320, 0.2); buzz(80); $('#done', ov)?.classList.add('pulse'); } } } });
      s._t0 = performance.now();
      say(exName(s.id));
      $('#pause', ov).onclick = () => { paused = !paused; paused ? fig.pause() : fig.resume(); $('#pause', ov).innerHTML = paused ? '▶ ' + t('resume') : '⏸ ' + t('pause'); };
      ($('#done', ov) || $('#skip', ov)).onclick = () => advance();
    }
    $('#quit', ov).onclick = () => { if (confirm(t('quitQ'))) close(); };
  }
  function fmtT(x) { x = Math.ceil(x); return x >= 60 ? Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0') : String(x); }
  function account(s, secs) { sec += secs; kcal += (s.rest ? 1.5 : EXERCISES[s.id].met) * kg * secs / 3600; }
  function advance() {
    const s = steps[i];
    if (!s.rest) { const el = (performance.now() - s._t0) / 1000; account(s, EXERCISES[s.id].type === 'time' ? Math.min(el, s.amt) : el); }
    paused = false; i++; beep(660, 0.1); buzz(40); show();
  }
  tick = setInterval(() => {
    const now = performance.now(), dt = (now - last) / 1000; last = now;
    const s = steps[i]; if (!s || paused) { if (s && !s.rest && paused) s._t0 += dt * 1000; return; }
    if (s.rest || EXERCISES[s.id].type === 'time') {
      const before = Math.ceil(left);
      left -= dt;
      if (s.rest) account(s, dt);
      const cd = $('#cd', ov); if (cd) cd.textContent = s.rest ? Math.max(0, Math.ceil(left)) : fmtT(Math.max(0, left));
      const rp = $('#rp', ov); if (rp) rp.style.strokeDashoffset = (326.7 * (1 - Math.max(0, left) / s.sec)).toFixed(1);
      if (Math.ceil(left) !== before && Math.ceil(left) <= 3 && Math.ceil(left) > 0) beep(880, 0.1);
      if (left <= 0) { beep(1320, 0.3); buzz([60, 40, 60]); advance(); }
    }
  }, 100);
  function finish() {
    clearInterval(tick); keepAwake(false);
    const wasDone = !!S.ch.done[d];
    const rec = { date: today(), kcal: Math.round(kcal), sec: Math.round(sec) };
    if (!wasDone) S.ch.done[d] = rec; save();
    const all = curDay() > 30;
    ov.innerHTML = `<div class="pdone"><div class="confetti">${Array.from({ length: 40 }, (_, k) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 1.5).toFixed(2)}s;--h:${Math.floor(Math.random() * 360)}"></i>`).join('')}</div>
      <div class="medal">🏅</div><h1>${all ? t('chDone') : t('dayDone', { n: d })}</h1><p>${t('great')}</p>
      <div class="kv big"><span>🔥 ${rec.kcal} ${t('kcal')}</span><span>⏱ ${Math.max(1, Math.round((Date.now() - startT) / 60000))} ${t('min')}</span><span>📅 ${streak()} ${t('streak')}</span></div>
      ${wasDone ? '' : `<div class="fb"><div class="lbl">${t('fbQ')}</div><div class="fbb">${t('fb').map((x, k) => `<button class="btn ghost" data-fb="${k}">${x}</button>`).join('')}</div><p class="small" id="fbm"></p></div>`}
      ${weighDue() ? `<div class="card weigh due"><h3>${t('weighDue')}</h3><form class="wform"><input name="kg" type="number" inputmode="decimal" step="0.1" placeholder="${curWeight()}" required><span>kg</span><button class="btn">${t('record')}</button></form></div>` : ''}
      <button class="btn big" id="home">${t('backHome')}</button></div>`;
    wireWeigh(ov);
    say(t('great'));
    ov.querySelectorAll('[data-fb]').forEach(b => b.onclick = () => {
      const k = +b.dataset.fb;
      S.ch.mult = Math.round(100 * Math.max(0.4, Math.min(2.2, S.ch.mult * [1.08, 1, 0.92][k]))) / 100;
      S.ch.done[d].fb = k; save();
      ov.querySelectorAll('[data-fb]').forEach(x => { x.disabled = true; x.classList.toggle('sel', x === b); });
      $('#fbm', ov).textContent = t(['fbEasy', 'fbOk', 'fbHard'][k]);
    });
    checkAch();
    ov.querySelector('.wform')?.addEventListener('submit', () => setTimeout(() => { ov.remove(); document.body.classList.remove('noscroll'); }, 0));
    $('#home', ov).onclick = () => { close(); location.hash = ''; render(); };
  }
  show();
}

render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
