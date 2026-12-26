/* ============================================================
   CHROME · d17 — shell, router, state, actions
   ============================================================ */
window.VIEWS = {};
var LS = 'khatwa17.v1';
var DEF = { lang:'ar', theme:'light', accent:'#3F6FB0', enrolled:['c2'], saved:['c1'], role:'student', route:'', user:'أحمد' };
var S = Object.assign({}, DEF);

try { var raw = localStorage.getItem(LS); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
function save() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }

function t(k) { var d = I18N[S.lang] || I18N.ar; return d[k] != null ? d[k] : (I18N.ar[k] || k); }
function L(o, f) { f = f || 't'; if (S.lang === 'en' && o[f + 'En']) return o[f + 'En']; return o[f] || ''; }
function isEn() { return S.lang === 'en'; }
function num(n) { return String(n).replace(/\d/g, function (d) { return '0123456789'[d]; }); }
function egp(n, cls) {
  return '<span class="price ' + (cls || '') + '"><span class="n">' + num(n) + '</span><span class="cur">' + t('egp') + '</span></span>';
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
function course(id) { return D.courses.filter(function (c) { return c.id === id; })[0]; }
function teacher(id) { return D.teachers.filter(function (x) { return x.id === id; })[0]; }
function isEnrolled(id) { return S.enrolled.indexOf(id) > -1; }
function isSaved(id) { return S.saved.indexOf(id) > -1; }

/* ---------------- toast + sheet ---------------- */
var toastT;
function toast(msg) {
  var el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('on'); }, 2100);
}
function sheet(html) {
  document.getElementById('sheet-body').innerHTML = html;
  document.getElementById('sheet').classList.add('on');
}
function closeSheet() { document.getElementById('sheet').classList.remove('on'); }

/* ---------------- theme ---------------- */
function applyTheme() {
  var h = document.documentElement;
  h.setAttribute('data-theme', S.theme);
  h.setAttribute('lang', S.lang);
  h.setAttribute('dir', isEn() ? 'ltr' : 'rtl');
  h.style.setProperty('--ac', S.accent);
  var meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#0E1013' : '#E8EBEF');
  document.title = (isEn() ? 'AL-KHOTWA — Chrome' : 'الخطوة أكاديمي — CHROME');
}

/* ---------------- router ---------------- */
function parseHash() {
  var h = (location.hash || '').replace(/^#\/?/, '');
  if (!h) return null;
  var p = h.split('/');
  return { name: p[0], params: p.slice(1) };
}
function go(path) { location.hash = '#/' + path; }
function currentRoute() {
  var r = parseHash();
  if (!r) { r = S.route ? parseHash2(S.route) : { name: 'splash', params: [] }; }
  return r;
}
function parseHash2(str) { var p = str.split('/'); return { name: p[0], params: p.slice(1) }; }

var BB = [
  { r: 'home', k: 'home', ic: 'home' },
  { r: 'courses', k: 'courses', ic: 'grid' },
  { ai: true },
  { r: 'packages', k: 'packages', ic: 'layers' },
  { r: 'account', k: 'account', ic: 'user' }
];

function headerHTML(v, r) {
  var back = v.back;
  var left = back
    ? '<button class="hd-b back" data-act="back" aria-label="back">' + ic('back') + '</button>'
    : '<div class="lp"><img src="logo-mark.png" alt="الخطوة أكاديمي"></div>';
  var right = v.right === false ? '' : (v.right || '<button class="hd-b" data-act="search" aria-label="search">' + ic('search') + '</button>');
  return '<header class="hd"><div class="hd-in">' + left +
    '<div class="hd-t"><div class="hd-k">' + (v.kicker || t('platform')) + (v.kicker2 ? ' <b>·</b> ' + v.kicker2 : '') + '</div>' +
    '<div class="hd-h">' + v.title + '</div>' +
    (v.sub ? '<div class="hd-s">' + v.sub + '</div>' : '') + '</div>' + right + '</div></header>';
}

function bottomHTML(r) {
  var html = BB.map(function (b) {
    if (b.ai) return '<button class="bb-ai" data-act="assistant" aria-label="' + t('assistant') + '"><img src="logo-mark.png" alt=""></button>';
    var on = (r.name === b.r) || (b.r === 'courses' && r.name === 'course') || (b.r === 'courses' && r.name === 'lesson') || (b.r === 'packages' && r.name === 'store') || (b.r === 'account' && ['myCourses', 'saved', 'notifications', 'wallet', 'settings', 'support'].indexOf(r.name) > -1);
    return '<button class="bb-i' + (on ? ' on' : '') + '" data-act="go" data-to="' + b.r + '">' + ic(b.ic) + '<span>' + t(b.k) + '</span></button>';
  }).join('');
  return '<nav class="bb" id="bb">' + html + '</nav>';
}

var lastY = 0, bbHidden = false;
function onScroll() {
  var y = window.scrollY || document.documentElement.scrollTop;
  var bb = document.getElementById('bb');
  if (!bb) return;
  if (y > lastY + 8 && y > 90 && !bbHidden) { bb.classList.add('hide'); bbHidden = true; }
  else if (y < lastY - 6 && bbHidden) { bb.classList.remove('hide'); bbHidden = false; }
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });

function render() {
  var r = currentRoute();
  var v = VIEWS[r.name];
  if (!v) { r = { name: 'home', params: [] }; v = VIEWS.home; }
  S.route = r.name + (r.params.length ? '/' + r.params.join('/') : ''); save();
  var out = v(r.params, r);
  var app = document.getElementById('app');
  if (out.bare) { app.innerHTML = out.html; }
  else {
    app.innerHTML = headerHTML(out, r) + '<main class="screen' + (out.nobb ? ' nobb' : '') + (r.name === 'course' ? ' course-screen' : '') + '">' + out.html + '</main>' + (out.nobb ? '' : bottomHTML(r));
  }
  bbHidden = false; lastY = 0;
  window.scrollTo(0, 0);
  applyTheme();
  if (out.after) out.after();
}

/* ---------------- shared bits ---------------- */
function coverHTML(c, cls) {
  var locked = !isEnrolled(c.id) && !c.free;
  return '<div class="cv ' + (cls || '') + '">' +
    '<span class="cv-chip"><span class="chip glass">' + L(c, 'tag') + '</span></span>' +
    (locked ? '<span class="cv-lock">' + ic('lock') + '</span>' : '') +
    '<span class="cv-tag">AL-KHOTWA</span>' +
    ic(c.ic, 'cv-ic') +
    '<span class="cv-num">' + num(c.lessons) + ' ' + (isEn() ? 'LESSONS' : 'درس') + '</span></div>';
}
function courseCard(c) {
  var sub = isEnEnrolled(c);
  var foot = c.free ? '<span class="price free">' + t('free') + '</span>' :
    (sub ? '<span class="badge-sub">' + ic('checkc', 'sm') + t('subscribed') + '</span>' : egp(c.price));
  return '<article class="cc" data-act="openCourse" data-id="' + c.id + '">' + coverHTML(c) +
    '<div class="cc-body"><div class="cc-t">' + L(c, 't') + '</div>' +
    '<div class="cc-m">' + esc(L(teacher(c.teacher), 'name')) + '<i class="dot"></i>' + num(c.hours) + ' ' + t('hours') + '</div>' +
    (c.progress ? '<div class="prog"><i style="width:' + c.progress + '%"></i></div>' : '') +
    '<div class="cc-f">' + foot +
    '<span class="rating">' + ic('star') + num(c.rating) + ' <span>(' + num(c.reviews) + ')</span></span></div></div></article>';
}
function isEnEnrolled(c) { return isEnrolled(c.id); }
function courseRow(c) {
  return '<article class="cc wide" data-act="openCourse" data-id="' + c.id + '">' + coverHTML(c) +
    '<div class="cc-body"><div class="cc-t" style="height:auto;margin-bottom:3px">' + L(c, 't') + '</div>' +
    '<div class="cc-m">' + esc(L(teacher(c.teacher), 'name')) + '<i class="dot"></i>' + num(c.lessons) + ' ' + t('lesson') + '</div>' +
    '<div class="cc-f">' + (isEnrolled(c.id) ? '<span class="badge-sub">' + ic('checkc', 'sm') + t('subscribed') + '</span>' : (c.free ? '<span class="price free">' + t('free') + '</span>' : egp(c.price))) +
    '<span class="rating">' + ic('star') + num(c.rating) + '</span></div></div></article>';
}
function teacherRow(x) {
  return '<div class="t-card" data-act="openTeacher" data-id="' + x.id + '">' +
    '<div class="t-av">' + esc(x.ini) + '</div>' +
    '<div class="grow"><div class="t-n">' + esc(L(x, 'name')) + (x.verified ? ic('checkc', 'sm vb') : '') + '</div>' +
    '<div class="t-s">' + esc(L(x, 'subject')) + ' · ' + esc(L(x, 'dept')) + '</div>' +
    '<div class="t-m">' + ic('star', 'xs') + '<span class="n">' + num(x.rating) + '</span><span>·</span><span class="n">' + num(x.students) + '</span><span>' + t('students') + '</span></div></div>' +
    ic('chev', 'sm chev') + '</div>';
}
function lr(icn, title, sub, to, extra) {
  return '<button class="lr" ' + (to ? 'data-act="go" data-to="' + to + '"' : 'data-act="soon"') + '>' +
    '<span class="lr-ic">' + ic(icn) + '</span><div class="grow"><div class="lr-t">' + title + '</div>' +
    (sub ? '<div class="lr-s">' + sub + '</div>' : '') + '</div>' +
    (extra || '') + ic('chev', 'sm chev') + '</button>';
}

/* ---------------- actions ---------------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]');
  if (!el) return;
  var act = el.getAttribute('data-act');
  var id = el.getAttribute('data-id');
  switch (act) {
    case 'go': go(el.getAttribute('data-to')); break;
    case 'back': if (history.length > 1) history.back(); else go('home'); break;
    case 'soon': toast(t('comingSoon')); break;
    case 'soon-lock': toast(t('lockedNote')); break;
    case 'search': go('courses'); setTimeout(function () { var i = document.getElementById('q'); if (i) i.focus(); }, 120); break;
    case 'assistant':
      sheet('<div class="sheet-g"></div><div class="row g12"><div class="lp big" style="width:52px;height:52px;border-radius:16px"><img src="logo-mark.png" alt=""></div>' +
        '<div><div class="sheet-h">' + t('assistant') + '</div><div class="sheet-p">' + t('assistantSoon') + '</div></div></div>' +
        '<button class="btn chrome block mt16" data-act="sheet-close">' + t('comingSoon') + '</button>');
      break;
    case 'sheet-close': closeSheet(); break;
    case 'openCourse': go('course/' + id); break;
    case 'openTeacher': go('teacher/' + id); break;
    case 'splash': go('auth'); break;
    case 'role': S.role = el.getAttribute('data-role'); save(); document.querySelectorAll('.role').forEach(function (n) { n.classList.toggle('on', n === el); }); break;
    case 'auth-tab': document.querySelectorAll('.seg [data-tab]').forEach(function (n) { n.classList.toggle('on', n === el); }); document.getElementById('auth-form').setAttribute('data-mode', el.getAttribute('data-tab')); document.getElementById('signup-extra').style.display = el.getAttribute('data-tab') === 'signup' ? 'block' : 'none'; break;
    case 'auth-submit': e.preventDefault(); go('home'); toast(isEn() ? 'Signed in (demo)' : 'دخلت — نسخة تجريبية'); break;
    case 'dept': S.dept = el.getAttribute('data-dept'); render(); break;
    case 'sort': S.sort = el.getAttribute('data-sort'); render(); break;
    case 'viewmode': S.viewmode = el.getAttribute('data-mode'); save(); render(); break;
    case 'viewmode2': S.tmode = el.getAttribute('data-mode'); save(); render(); break;
    case 'chap': el.parentNode.classList.toggle('exp'); break;
    case 'lesson': {
      var cid = el.getAttribute('data-c'), lid = el.getAttribute('data-l'), lk = el.getAttribute('data-lk');
      if (lk === '1') { toast(t('lockedNote')); break; }
      go('lesson/' + cid + '/' + lid); break;
    }
    case 'enroll': {
      var c = course(id);
      if (!c) { var pk = D.packages.filter(function (x) { return x.id === id; })[0];
        if (pk) { sheet('<div class="sheet-g"></div><div class="sheet-h">' + L(pk, 't') + '</div>' +
          '<div class="sheet-p">' + (isEn() ? 'Demo subscription — no payment is taken.' : 'اشتراك تجريبي — مفيش دفع حقيقي في النموذج.') + '</div>' +
          '<div class="row between mt16"><span class="muted">' + t('total') + '</span>' + egp(pk.price) + '</div>' +
          '<button class="btn chrome block mt16" data-act="sheet-close">' + t('subscribePack') + '</button>' +
          '<button class="btn ghost block mt8" data-act="sheet-close">' + (isEn() ? 'Cancel' : 'إلغاء') + '</button>');
          break; }
        toast(t('comingSoon')); break; }
      sheet('<div class="sheet-g"></div><div class="sheet-h">' + L(c, 't') + '</div>' +
        '<div class="sheet-p">' + (isEn() ? 'Demo subscription — no payment is taken.' : 'اشتراك تجريبي — مفيش دفع حقيقي في النموذج.') + '</div>' +
        '<div class="row between mt16"><span class="muted">' + t('total') + '</span>' + egp(c.price) + '</div>' +
        '<button class="btn chrome block mt16" data-act="confirm-enroll" data-id="' + c.id + '">' + t('subscribe') + '</button>' +
        '<button class="btn ghost block mt8" data-act="sheet-close">' + (isEn() ? 'Cancel' : 'إلغاء') + '</button>');
      break;
    }
    case 'confirm-enroll': {
      var cc = id; if (S.enrolled.indexOf(cc) < 0) S.enrolled.push(cc); save(); closeSheet(); render();
      toast(isEn() ? 'Subscribed — chapters unlocked' : 'تم الاشتراك — الشابترات اتفتحت');
      break;
    }
    case 'tab': {
      var panel = el.getAttribute('data-panel');
      document.querySelectorAll('.tab').forEach(function (n) { n.classList.toggle('on', n === el); });
      document.querySelectorAll('.tabpanel').forEach(function (n) { n.style.display = n.getAttribute('data-panel') === panel ? 'block' : 'none'; });
      break;
    }
    case 'markdone': el.outerHTML = '<span class="chip ac">' + ic('check', 'xs') + t('done') + '</span>'; toast(isEn() ? 'Lesson completed' : 'الدرس اتعلّم كمكتمل'); break;
    case 'star': { var n = +el.getAttribute('data-n'); document.querySelectorAll('.star').forEach(function (s) { s.classList.toggle('on', +s.getAttribute('data-n') <= n); }); toast(t('thanks')); break; }
    case 'save-note': toast(isEn() ? 'Note saved' : 'الملاحظة اتحفظت'); break;
    case 'bookmark': {
      var bid = el.getAttribute('data-id');
      var i = S.saved.indexOf(bid);
      if (i > -1) { S.saved.splice(i, 1); toast(isEn() ? 'Removed from saved' : 'اتشال من المحفوظات'); }
      else { S.saved.push(bid); toast(isEn() ? 'Saved' : 'اتحفظ'); }
      save(); el.classList.toggle('ac'); break;
    }
    case 'ans': {
      var q = +el.getAttribute('data-q'), a = +el.getAttribute('data-a');
      QS.answers[q] = a; render(); break;
    }
    case 'qnext': { if (QS.i < D.quiz.qs.length - 1) { QS.i++; render(); } else { go('quizresult'); } break; }
    case 'qprev': { if (QS.i > 0) { QS.i--; render(); } break; }
    case 'qretry': QS = { i: 0, answers: {} }; go('quiz'); break;
    case 'theme': S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); render(); break;
    case 'accent': S.accent = el.getAttribute('data-ac'); save(); applyTheme(); render(); break;
    case 'lang': S.lang = el.getAttribute('data-lang'); save(); applyTheme(); render(); break;
    case 'toggle': el.classList.toggle('on'); break;
    case 'logout': S.route = 'splash'; save(); go('splash'); break;
    case 'readall': D.notifs.forEach(function (n) { n.unread = false; }); render(); toast(isEn() ? 'All marked read' : 'كله اتقرأ'); break;
    case 'send': { var box = document.getElementById('msg'); if (box && box.value.trim()) { box.value = ''; toast(t('sent')); } else toast(t('typeMsg')); break; }
    case 'buy': toast(isEn() ? 'Added to cart (demo)' : 'اتضاف للسلة — تجريبي'); break;
  }
});
document.addEventListener('input', function (e) {
  if (e.target.id === 'q') { S.q = e.target.value; var list = document.getElementById('list'); if (list && VIEWS.courses) { var r = { name: 'courses', params: [] }; var out = VIEWS.courses(r.params, r); list.innerHTML = out.list; } }
});
var QS = { i: 0, answers: {} };

/* ---------------- boot ---------------- */
function boot() {
  applyTheme();
  if (!location.hash) {
    var first = S.route && S.route !== 'splash' ? '#/' + S.route : '#/splash';
    history.replaceState(null, '', first);
  }
  window.addEventListener('hashchange', render);
  render();
}
document.addEventListener('DOMContentLoaded', boot);
