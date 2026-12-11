// 퀴즈 화면 그리기와 채점
const $ = s => document.querySelector(s);
const PARTS = { concept: '개념 확인', circuit: '회로 그리기', essay: '서술형' };
const GUIDE = {
  concept: 'OX·빈칸·계산 위주입니다. 답을 쓰고 Enter 또는 [확인]을 누르세요. 표기(대소문자, 띄어쓰기)는 무시합니다.',
  circuit: '빈 그림판에 직접 그린 뒤 [모범답안 보기]를 눌러 그림과 체크리스트로 스스로 채점하세요.',
  essay: '시험처럼 답안을 먼저 써 보세요. [모범답안 보기]를 누르면 핵심 키워드가 내 답안에 들어갔는지 표시됩니다.',
};
const PICK = { concept: 8, circuit: 4, essay: 4 }; // 최종본에서 강의별 문제 중 뽑을 개수

// 저장소를 못 쓰는 환경에서도 동작하도록
const ls = {
  get: (k, s = localStorage) => { try { return s.getItem(k); } catch (e) { return null; } },
  set: (k, v, s = localStorage) => { try { s.setItem(k, v); } catch (e) { /* 저장 불가 */ } },
};
const store = JSON.parse(ls.get('caquiz') || '{}');
const save = () => ls.set('caquiz', JSON.stringify(store));
const rec = id => (store[id] = store[id] || {});
const norm = s => String(s).toLowerCase().replace(/[\s_\-·.,()'"%]/g, '');
const same = (v, answers) => answers.some(a => norm(a) === norm(v));

let lec = ls.get('caquiz-lec') || QUIZ[0].id;
if (!QUIZ.some(x => x.id === lec)) lec = QUIZ[0].id;
let part = ls.get('caquiz-part') || 'concept';
let seed = +(ls.get('caquiz-seed', sessionStorage) || Date.now() % 100000);
ls.set('caquiz-seed', seed, sessionStorage);
let resetArmed = false;

// 같은 seed 면 같은 순서로 섞이게 (최종본 문제 고정용)
function shuffled(arr, s) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function questions() {
  const L = QUIZ.find(x => x.id === lec);
  const own = L[part] || [];
  if (!L.mix) return own;
  const pool = [];
  for (const x of QUIZ) if (!x.mix) for (const q of x[part] || []) pool.push(q);
  return own.concat(shuffled(pool, seed).slice(0, PICK[part]));
}

/* ---------- 탭 ---------- */
function tabs() {
  $('#lecTabs').innerHTML = QUIZ.map(x => `<button data-lec="${x.id}" class="${x.id === lec ? 'on' : ''}">${x.title}</button>`).join('');
  $('#partTabs').innerHTML = Object.entries(PARTS).map(([k, v]) => `<button data-part="${k}" class="${k === part ? 'on' : ''}">${v}</button>`).join('');
  $('#shuffle').hidden = !QUIZ.find(x => x.id === lec).mix;
  $('#guide').textContent = GUIDE[part];
}

function score() {
  const qs = questions();
  let done = 0, ok = 0;
  for (const q of qs) {
    const r = store[q.id];
    if (r && r.r) { done++; if (r.r === 'ok') ok++; else if (r.r === 'part') ok += 0.5; }
  }
  $('#score').textContent = `${done}/${qs.length} 풀이 · 점수 ${ok}/${qs.length}`;
}

/* ---------- 카드 HTML ---------- */
const src = q => (q.src ? `<span class="tag">${q.src}</span>` : '');

function conceptBody(q) {
  const r = store[q.id] || {};
  if (q.t === 'ox') return `<div class="row">${['O', 'X'].map(v => `<button class="btn" data-act="pick" data-v="${v}" ${r.r ? 'disabled' : ''}>${v}</button>`).join('')}</div>`;
  if (q.t === 'mc') return `<div class="opts">${q.o.map((o, i) => `<button class="btn" data-act="pick" data-v="${i}" ${r.r ? 'disabled' : ''}>${i + 1}. ${o}</button>`).join('')}</div>`;
  const fields = q.t === 'multi' ? q.f : [{ l: '', a: q.a }];
  return `<div class="${q.t === 'multi' ? 'fields' : 'row'}">` +
    fields.map((f, i) => `<label>${f.l}<input type="text" data-i="${i}" value="${(r.v || [])[i] || ''}" placeholder="답" ${r.r ? 'disabled' : ''}></label>`).join('') +
    `</div><div class="row"><button class="btn main" data-act="check" ${r.r ? 'disabled' : ''}>확인</button></div>`;
}

function correctText(q) {
  if (q.t === 'ox') return q.a;
  if (q.t === 'mc') return `${q.a + 1}. ${q.o[q.a]}`;
  if (q.t === 'multi') return q.f.map(f => `${f.l} ${f.a[0]}`).join(', ');
  return q.a[0];
}

function feedback(q) {
  const r = store[q.id];
  if (!r || !r.r) return '';
  const head = r.r === 'ok' ? '<b class="ok">정답</b>' : `<b class="no">오답</b> · 정답: ${correctText(q)}`;
  return `<div class="exp">${head}${q.e ? `<div>${q.e}</div>` : ''}</div>`;
}

function grader(q) {
  const r = store[q.id] || {};
  return `<div class="grade">스스로 채점:
    ${[['ok', '맞음'], ['part', '부분'], ['no', '틀림']].map(([k, v]) => `<button class="btn ${r.r === k ? 'on' : ''}" data-act="grade" data-v="${k}">${v}</button>`).join('')}</div>`;
}

function answerBlock(q) {
  const r = store[q.id] || {};
  if (!r.show) return '';
  let h = '<div class="ans">';
  if (q.svg) h += SVG(q.svg);
  if (q.html) h += q.html;
  if (q.a && part !== 'concept') h += q.a;
  if (q.k) {
    const mine = norm(r.a || '');
    h += '<h4>핵심 키워드 (내 답안에 들어간 것은 초록색)</h4><div class="kw">' +
      q.k.map(k => `<span class="${mine.includes(norm(k)) ? 'hit' : ''}">${k}</span>`).join('') + '</div>';
  }
  if (q.chk) {
    h += '<h4>체크리스트</h4><ul class="chk">' +
      q.chk.map((c, i) => `<li><input type="checkbox" data-act="tick" data-i="${i}" ${(r.c || [])[i] ? 'checked' : ''}><span>${c}</span></li>`).join('') + '</ul>';
  }
  return h + '</div>' + grader(q);
}

function card(q, n) {
  const r = store[q.id] || {};
  let body = '';
  if (part === 'concept') body = conceptBody(q) + feedback(q);
  else {
    if (part === 'circuit') body = `<div class="pad"><canvas></canvas><div class="tools">
      <button class="btn on" data-act="pen">펜</button><button class="btn" data-act="eraser">지우개</button>
      <button class="btn" data-act="clear">전체 지우기</button></div></div>`;
    else body = `<textarea placeholder="답안을 써 보세요 (자동 저장)">${r.a || ''}</textarea>`;
    body += `<div class="row" style="margin-top:10px"><button class="btn main" data-act="show">${r.show ? '모범답안 닫기' : '모범답안 보기'}</button></div>` + answerBlock(q);
  }
  return `<article class="card ${r.r || ''}" data-id="${q.id}">
    <div class="qhead"><span class="qnum">${n}.</span>${src(q)}</div>
    <div class="q">${q.q}</div>${q.code ? `<pre class="code">${q.code}</pre>` : ''}${body}</article>`;
}

/* ---------- 그리기 ---------- */
const pads = {}; // 문제 id → 그림 dataURL (탭 이동해도 유지)

function setupPad(cv, id) {
  const ratio = window.devicePixelRatio || 1;
  cv.width = cv.clientWidth * ratio;
  cv.height = cv.clientHeight * ratio;
  const ctx = cv.getContext('2d');
  ctx.scale(ratio, ratio);
  ctx.lineCap = ctx.lineJoin = 'round';
  if (pads[id]) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0, cv.clientWidth, cv.clientHeight); img.src = pads[id]; }
  let drawing = false, erase = false;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => {
    drawing = true; cv.setPointerCapture(e.pointerId);
    ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
    ctx.lineWidth = erase ? 18 : 2; ctx.strokeStyle = '#18181b';
    ctx.beginPath(); ctx.moveTo(...pos(e));
  };
  cv.onpointermove = e => { if (drawing) { ctx.lineTo(...pos(e)); ctx.stroke(); } };
  cv.onpointerup = cv.onpointercancel = () => { if (drawing) { drawing = false; pads[id] = cv.toDataURL(); } };
  cv.setErase = v => (erase = v);
  cv.clear = () => { ctx.clearRect(0, 0, cv.width, cv.height); delete pads[id]; };
}

/* ---------- 그리기(화면) ---------- */
function render() {
  tabs();
  const qs = questions();
  $('#list').innerHTML = qs.length ? qs.map((q, i) => card(q, i + 1)).join('') : '<p class="empty">문제가 없습니다.</p>';
  if (part === 'circuit') document.querySelectorAll('.card').forEach(c => setupPad(c.querySelector('canvas'), c.dataset.id));
  score();
}

function rerenderCard(el, q) {
  const n = el.querySelector('.qnum').textContent.replace('.', '');
  const keep = el.querySelector('canvas');
  el.outerHTML = card(q, n);
  const fresh = document.querySelector(`.card[data-id="${q.id}"]`);
  if (keep) { const cv = fresh.querySelector('canvas'); cv.replaceWith(keep); }
  score();
}

/* ---------- 이벤트 ---------- */
function find(id) { return questions().find(q => q.id === id); }

function check(el, q) {
  const r = rec(q.id);
  const vals = [...el.querySelectorAll('input[type=text]')].map(i => i.value.trim());
  if (vals.some(v => !v)) return;
  const fields = q.t === 'multi' ? q.f : [{ a: q.a }];
  r.v = vals;
  r.r = fields.every((f, i) => same(vals[i], f.a)) ? 'ok' : 'no';
  save(); rerenderCard(el, q);
  const fresh = document.querySelector(`.card[data-id="${q.id}"]`);
  fresh.querySelectorAll('input[type=text]').forEach((inp, i) => inp.classList.add(same(inp.value, fields[i].a) ? 'right' : 'wrong'));
}

document.addEventListener('click', e => {
  const t = e.target.closest('button, input[type=checkbox]');
  if (!t) return;
  if (t.dataset.lec) { lec = t.dataset.lec; ls.set('caquiz-lec', lec); return render(); }
  if (t.dataset.part) { part = t.dataset.part; ls.set('caquiz-part', part); return render(); }
  if (t.id === 'shuffle') { seed = Date.now() % 100000; ls.set('caquiz-seed', seed, sessionStorage); return render(); }
  if (t.id === 'reset') {
    // 확인창(confirm)이 막힌 환경이 있어 두 번 누르기로 확인
    if (!resetArmed) {
      resetArmed = true; t.textContent = '한 번 더 누르면 초기화';
      setTimeout(() => { resetArmed = false; t.textContent = '이 파트 초기화'; }, 3000);
      return;
    }
    resetArmed = false; t.textContent = '이 파트 초기화';
    questions().forEach(q => { delete store[q.id]; delete pads[q.id]; });
    save(); return render();
  }
  const el = t.closest('.card');
  if (!el || !t.dataset.act) return;
  const q = find(el.dataset.id), r = rec(q.id), act = t.dataset.act;

  if (act === 'pick') {
    const v = t.dataset.v;
    r.r = (q.t === 'ox' ? v === q.a : +v === q.a) ? 'ok' : 'no';
    save(); rerenderCard(el, q);
    if (q.t === 'mc') {
      const btns = document.querySelectorAll(`.card[data-id="${q.id}"] .opts .btn`);
      btns[q.a].classList.add('right');
      if (+v !== q.a) btns[+v].classList.add('wrong');
    }
  } else if (act === 'check') check(el, q);
  else if (act === 'show') { r.show = !r.show; save(); rerenderCard(el, q); }
  else if (act === 'grade') { r.r = t.dataset.v; save(); rerenderCard(el, q); }
  else if (act === 'tick') { r.c = r.c || []; r.c[t.dataset.i] = t.checked; save(); }
  else {
    const cv = el.querySelector('canvas');
    if (act === 'clear') return cv.clear();
    cv.setErase(act === 'eraser');
    el.querySelectorAll('[data-act=pen],[data-act=eraser]').forEach(b => b.classList.toggle('on', b === t));
  }
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.target.type !== 'text') return;
  const el = e.target.closest('.card');
  check(el, find(el.dataset.id));
});

// 서술형 답안 자동 저장
document.addEventListener('input', e => {
  if (e.target.tagName !== 'TEXTAREA') return;
  rec(e.target.closest('.card').dataset.id).a = e.target.value;
  save();
});

render();
