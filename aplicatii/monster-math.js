(function (global) {
  'use strict';
  const FOODS = [
    { key: 'mar', one: 'măr', many: 'mere', add: 'un măr', emoji: '🍎' },
    { key: 'para', one: 'pară', many: 'pere', add: 'o pară', emoji: '🍐' },
    { key: 'morcov', one: 'morcov', many: 'morcovi', add: 'un morcov', emoji: '🥕' }
  ];
  const scriptBase = typeof document !== 'undefined' && document.currentScript && document.currentScript.src
    ? new URL('.', document.currentScript.src).href : '';

  function numberPool(numbers) {
    return [...new Set((Array.isArray(numbers) ? numbers : [])
      .filter(n => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 10))].sort((a, b) => a - b);
  }

  /* Targets and plate capacity stay within the selected unit; there is no adaptive level change. */
  function createSession(numbers, options = {}) {
    const pool = numberPool(numbers);
    const fixed = options.target !== 'auto' && options.target !== undefined && pool.includes(Number(options.target))
      ? Number(options.target) : null;
    const onChange = options.onChange || (() => {});
    const clock = options.clock || { setTimeout: global.setTimeout.bind(global), clearTimeout: global.clearTimeout.bind(global) };
    const timers = new Set();
    let generation = 0;
    const state = {
      pool, max: pool.length ? pool[pool.length - 1] : 0, round: 0, rounds: 5,
      count: 0, target: pool.length ? (fixed === null ? pool[0] : fixed) : null,
      phase: pool.length ? 'playing' : 'unavailable', helped: false, attempts: 0,
      status: 'ready', records: []
    };
    const snapshot = () => ({ ...state, pool: state.pool.slice(), records: state.records.map(r => ({ ...r })) });
    const notify = () => onChange(snapshot());
    const cancelTimers = () => { generation++; timers.forEach(id => clock.clearTimeout(id)); timers.clear(); };
    const later = (fn, ms) => {
      const token = generation;
      const id = clock.setTimeout(() => { timers.delete(id); if (token === generation && state.phase !== 'closed') fn(); }, ms);
      timers.add(id);
    };
    const edit = delta => {
      if (state.phase !== 'playing') return false;
      const count = Math.max(0, Math.min(state.max, state.count + delta));
      if (count === state.count) return false;
      state.count = count; state.status = 'ready'; notify(); return true;
    };
    return {
      snapshot,
      add: () => edit(1),
      remove: () => edit(-1),
      hint() {
        if (state.phase !== 'playing') return false;
        state.helped = true; state.status = 'counting'; notify(); return true;
      },
      feed() {
        if (state.phase !== 'playing') return false;
        state.attempts++;
        if (state.count !== state.target) { state.status = 'retry'; notify(); return false; }
        state.records.push({ target: state.target, food: FOODS[state.round % FOODS.length].key, helped: state.helped, attempts: state.attempts });
        state.phase = 'eating'; state.status = 'correct'; notify();
        later(() => { state.count = 0; state.phase = state.records.length === state.rounds ? 'done' : 'served'; if(state.phase==='done')globalThis.EPS_levelFireworks?.(); notify(); }, 1100);
        return true;
      },
      next() {
        if (state.phase !== 'served') return false;
        cancelTimers(); state.round++; state.count = 0; state.helped = false; state.attempts = 0;
        state.target = fixed === null ? pool[state.round % pool.length] : fixed;
        state.phase = 'playing'; state.status = 'ready'; notify(); return true;
      },
      close() { cancelTimers(); state.phase = 'closed'; }
    };
  }

  function monsterMarkup(extra = '') {
    return `<span class="mm-monster ${extra}" aria-hidden="true"><span class="mm-eyes"><i></i><i></i></span><span class="mm-mouth"></span></span>`;
  }
  function plateMarkup(state, food, photo) {
    if (!state.count) return `<p class="mm-empty">${state.phase === 'served' ? (state.target === 0 ? 'Farfuria a rămas goală.' : 'Porția a fost mâncată.') : 'Farfuria e goală.'}${state.helped && state.pool.includes(0) ? '<strong>0</strong>' : ''}</p>`;
    return Array.from({ length: state.count }, (_, i) => `<button type="button" class="mm-portion" data-mm="take" aria-label="${state.helped ? (i + 1) + '. ' : ''}Pune înapoi ${food.add}" style="--i:${i}" ${state.phase === 'playing' ? '' : 'disabled'}>${photo(food)}${state.helped ? `<span class="mm-number" aria-hidden="true">${i + 1}</span>` : ''}</button>`).join('');
  }
  function init(options) {
    if (typeof document === 'undefined' || !options || typeof options.getNumbers !== 'function') return null;
    if (document.getElementById('monster-math-open')) return null;
    const anchor = document.getElementById('stages2');
    if (!anchor) return null;
    const entry = document.createElement('div'); entry.className = 'bar mm-entry';
    entry.innerHTML = `<button type="button" class="mm-launch" id="monster-math-open" aria-haspopup="dialog">${monsterMarkup('mm-mini')}<span>Monstrulețul cere o porție<small>Numără, așază, hrănește.</small></span></button>`;
    anchor.insertAdjacentElement('afterend', entry);
    const launch = entry.querySelector('button');
    const dialog = document.createElement('dialog'); dialog.className = 'mm-dialog';
    dialog.setAttribute('aria-labelledby', 'mm-title');
    dialog.innerHTML = `
      <header class="mm-header"><div><p>Ne jucăm cu numerele</p><h2 id="mm-title" tabindex="-1">Monstrulețul cere o porție</h2></div><button type="button" class="mm-close" data-mm="close" aria-label="Închide jocul">Închide ×</button></header>
      <div class="mm-body">
        <details class="mm-teacher"><summary>Pentru adult · alege porția</summary><label>Numărul cerut <select id="mm-target"><option value="auto">Pe rând</option></select></label><p id="mm-unit"></p><small>Schimbarea numărului începe o serie nouă de 5 porții.</small></details>
        <div class="mm-progress" id="mm-progress" aria-label="Progresul seriei"></div>
        <section id="mm-game">
          <div class="mm-greeting">${monsterMarkup()}<div class="mm-request"><span>Aș vrea…</span><h3 id="mm-request" tabindex="-1"></h3></div></div>
          <p class="mm-instruction">Pune alimente pe farfurie, unul câte unul. Apoi hrănește monstrulețul.</p>
          <div class="mm-kitchen"><div class="mm-source"><h3>Coșul</h3><button type="button" class="mm-add" data-mm="add"><span id="mm-source-photo"></span><span id="mm-add-label"></span></button></div><div class="mm-plate-area"><h3>Farfuria ta</h3><div class="mm-plate" id="mm-plate" role="group" aria-label="Alimentele de pe farfurie"></div><p class="mm-plate-tip">Atinge un aliment ca să-l pui înapoi în coș.</p></div></div>
          <div class="mm-actions"><button type="button" class="mm-primary" data-mm="feed">Hrănește monstrulețul</button><button type="button" class="mm-primary" data-mm="next" hidden>Porția următoare →</button><button type="button" class="mm-help" data-mm="hint">Numărăm împreună</button><button type="button" class="mm-secondary" data-mm="remove">Scoate un aliment</button></div>
          <p class="mm-feedback" id="mm-feedback" role="status" aria-live="polite" aria-atomic="true"></p>
        </section>
        <section class="mm-summary" id="mm-summary" hidden><div class="mm-finish">${monsterMarkup()}</div><h3 tabindex="-1" id="mm-done-title">5 porții pregătite!</h3><p>Mulțumesc! Mi-a plăcut să numărăm împreună.</p><details><summary>Pentru adult · observații din această serie</summary><div id="mm-observations"></div></details><div class="mm-actions"><button type="button" class="mm-primary" data-mm="restart">Încă 5 porții</button><button type="button" class="mm-secondary" data-mm="close">Înapoi la Aventura numerelor</button></div></section>
      </div>`;
    document.body.append(dialog);
    const $ = selector => dialog.querySelector(selector);
    const targetSelect = $('#mm-target');
    let session = null, opener = launch, selected = 'auto', lastPhase = '', unit = '', livePool = [];
    const photo = food => `<img class="mm-photo" src="${scriptBase}img/realiste/${food.key}.webp" alt="" data-food="${food.key}" draggable="false">`;
    const updateChoices = () => {
      livePool = numberPool(options.getNumbers());
      if (selected !== 'auto' && !livePool.includes(Number(selected))) selected = 'auto';
      targetSelect.replaceChildren();
      const addOption = (value, text) => { const o = document.createElement('option'); o.value = value; o.textContent = text; targetSelect.append(o); };
      addOption('auto', 'Pe rând'); livePool.forEach(n => addOption(String(n), String(n))); targetSelect.value = selected;
      unit = typeof options.getUnit === 'function' ? String(options.getUnit()) : '';
      $('#mm-unit').textContent = (unit ? unit + '. ' : '') + 'Folosim numerele: ' + livePool.join(', ') + '.';
    };
    const focusIfShown = selector => { const el = $(selector); if (dialog.open && el && !el.hidden) el.focus({ preventScroll: true }); };
    const render = state => {
      if (!dialog.open || state.phase === 'closed') return;
      const food = FOODS[state.round % FOODS.length], playing = state.phase === 'playing', done = state.phase === 'done';
      const plateFocused = document.activeElement && document.activeElement.closest && document.activeElement.closest('#mm-plate');
      dialog.dataset.phase = state.phase; dialog.dataset.empty = String(state.target === 0);
      $('#mm-progress').innerHTML = Array.from({ length: state.rounds }, (_, i) => `<span class="${i < state.records.length ? 'mm-complete' : i === state.round ? 'mm-current' : ''}" aria-hidden="true">${i < state.records.length ? '✓' : i + 1}</span>`).join('') + `<b>${done ? 'Seria este gata' : 'Porția ' + (state.round + 1) + ' din 5'}</b>`;
      $('#mm-game').hidden = done; $('#mm-summary').hidden = !done;
      targetSelect.disabled = state.phase === 'eating';
      if (done) {
        const noHelp = state.records.filter(r => !r.helped).length, first = state.records.filter(r => r.attempts === 1).length;
        $('#mm-observations').innerHTML = `<p><b>${noHelp} din 5</b> porții fără butonul „Numărăm împreună”. <b>${first} din 5</b> porții potrivite la prima încercare.</p><table><thead><tr><th>Porția cerută</th><th>Încercări</th><th>Ajutor folosit</th></tr></thead><tbody>${state.records.map(r => { const f = FOODS.find(f => f.key === r.food); return `<tr><td>${r.target} ${r.target === 1 ? f.one : f.many}</td><td>${r.attempts}</td><td>${r.helped ? 'Numărăm împreună' : 'Fără butonul de ajutor'}</td></tr>`; }).join('')}</tbody></table>`;
        if (lastPhase !== 'done') focusIfShown('#mm-done-title'); lastPhase = state.phase; return;
      }
      $('#mm-request').innerHTML = `<strong>${state.target}</strong> ${state.target === 1 ? food.one : food.many}`;
      $('#mm-source-photo').innerHTML = photo(food); $('#mm-add-label').textContent = 'Adaugă ' + food.add;
      $('[data-mm="add"]').disabled = !playing || state.count >= state.max;
      $('[data-mm="remove"]').disabled = !playing || state.count === 0;
      $('[data-mm="hint"]').disabled = !playing;
      $('[data-mm="feed"]').disabled = !playing; $('[data-mm="feed"]').hidden = state.phase === 'served';
      $('[data-mm="next"]').hidden = state.phase !== 'served';
      $('#mm-plate').innerHTML = plateMarkup(state, food, photo);
      let message = 'Poți adăuga sau scoate alimente până când porția este gata.';
      if (state.status === 'retry') message = 'Încă nu este porția cerută. Mai numără o dată; poți adăuga sau scoate alimente.';
      else if (state.phase === 'eating' || state.phase === 'served') message = state.target === 0 ? 'Exact: nu ai pus niciun aliment. Ai pregătit porția 0!' : 'Exact porția cerută! Mulțumesc, e delicioasă!';
      else if (state.helped) message = state.count ? 'Arată pe rând fiecare imagine și spune numărul ei cu voce tare.' : 'Farfuria e goală. Privește porția cerută.';
      $('#mm-feedback').textContent = message;
      if (plateFocused && playing) focusIfShown($('#mm-plate button') ? '#mm-plate button' : '[data-mm="add"]');
      if (state.phase === 'served' && lastPhase !== 'served') focusIfShown('[data-mm="next"]');
      lastPhase = state.phase;
    };
    const begin = () => {
      if (session) session.close(); updateChoices(); lastPhase = '';
      session = createSession(livePool, { target: selected, onChange: render });
      render(session.snapshot());
    };
    const close = () => {
      if (session) session.close(); session = null;
      if (dialog.open && typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      dialog.dataset.phase = 'closed';
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    };
    const open = () => {
      opener = document.activeElement || launch;
      if (!dialog.open) { if (typeof dialog.showModal === 'function') dialog.showModal(); else { dialog.setAttribute('open', ''); dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); } }
      begin(); focusIfShown('#mm-title');
    };
    launch.addEventListener('click', open);
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    dialog.addEventListener('close', () => { if (!dialog.open && session) { session.close(); session = null; } });
    dialog.addEventListener('click', event => {
      const button = event.target.closest('[data-mm]'); if (!button || button.disabled) return;
      const action = button.dataset.mm;
      if (action === 'close') return close();
      if (action === 'restart') { begin(); focusIfShown('#mm-request'); return; }
      if (!session) return;
      if (action === 'add') session.add();
      if (action === 'remove' || action === 'take') session.remove();
      if (action === 'hint') session.hint();
      if (action === 'feed') session.feed();
      if (action === 'next') { session.next(); focusIfShown('#mm-request'); }
    });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab' || typeof dialog.showModal === 'function') return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]):not([hidden]),select:not([disabled]),summary')].filter(el => el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    dialog.addEventListener('error', event => {
      const img = event.target, food = img.dataset && FOODS.find(f => f.key === img.dataset.food);
      if (!food) return;
      const fallback = document.createElement('span'); fallback.className = 'mm-photo mm-fallback'; fallback.setAttribute('aria-hidden', 'true'); fallback.textContent = food.emoji; img.replaceWith(fallback);
    }, true);
    targetSelect.addEventListener('change', () => { selected = targetSelect.value; begin(); });
    const unitSelect = document.getElementById('uSel');
    if (unitSelect) unitSelect.addEventListener('change', () => { if (dialog.open) close(); });
    global.addEventListener('pagehide', () => { if (dialog.open) close(); });
    return { open, close };
  }

  const api = { init, numberPool, createSession };
  global.EPSMonsterMath = api;
  if (typeof module === 'object' && module.exports) module.exports = { ...api, plateMarkup };
})(typeof window !== 'undefined' ? window : globalThis);
