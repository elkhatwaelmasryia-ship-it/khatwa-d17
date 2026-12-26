/* ============================================================
   Views B — lesson · quiz · teachers · packages · store
   ============================================================ */
function findLesson(cid, lid) {
  var c = course(cid); if (!c) return null;
  for (var i = 0; i < c.chapters.length; i++) {
    var ch = c.chapters[i];
    for (var j = 0; j < ch.les.length; j++) {
      if ('l' + (ch.n * 10 + j) === lid) return { c: c, ch: ch, l: ch.les[j], n: j + 1 };
    }
  }
  return { c: c, ch: c.chapters[0], l: c.chapters[0].les[0], n: 1 };
}

VIEWS.lesson = function (p) {
  var f = findLesson(p[0], p[1]);
  if (!f) return VIEWS.home();
  var c = f.c, l = f.l;
  var next = f.ch.les[f.n] || (c.chapters[c.chapters.indexOf(f.ch) + 1] || { les: [] }).les[0];
  var nextT = next ? L(next, 't') : t('noMore');
  return {
    title: L(l, 't'), kicker: L(c, 't'), kicker2: t('lesson') + ' ' + num(f.n), sub: L(f.ch, 't'), back: true,
    right: '<button class="hd-b" data-act="go" data-to="course/' + c.id + '">' + ic('layers') + '</button>',
    html:
      '<div class="player"><span class="pl-chip"><span class="chip glass" dir="ltr">' + num(f.n) + ' / ' + num(f.ch.les.length) + '</span></span>' +
        '<div class="pl-play"><button class="pl-btn" data-act="soon" aria-label="play">' + ic('play') + '</button></div>' +
        '<div class="pl-bar"><div class="pl-tk"><i></i></div><span class="pl-time">04:12 / 24:10</span>' +
        '<button style="background:none;border:0;color:#fff;padding:0;display:grid;place-items:center" data-act="soon">' + ic('expand', 'sm') + '</button></div></div>' +
      '<div class="lesson-h"><div class="grow"><div class="lesson-t">' + L(l, 't') + '</div>' +
        '<div class="lesson-s">' + L(c, 't') + ' · ' + L(f.ch, 't') + '</div></div>' +
        (l.st === 'done' ? '<span class="chip ac">' + ic('check', 'xs') + t('done') + '</span>' : '<button class="btn ghost sm" data-act="markdone">' + ic('check', 'sm') + t('markDone') + '</button>') + '</div>' +
      '<div class="tabs">' +
        [['next', t('nextLesson'), 'play'], ['att', t('attachments'), 'file'], ['quiz', t('quiz'), 'spark'], ['notes', t('notes'), 'edit'], ['rate', t('rate'), 'star'], ['help', t('support'), 'headset']].map(function (x, i) {
          return '<button class="tab' + (i === 0 ? ' on' : '') + '" data-act="tab" data-panel="' + x[0] + '">' + ic(x[2], 'xs') + ' ' + x[1] + '</button>';
        }).join('') + '</div>' +
      '<div class="tabpanel" data-panel="next">' +
        '<div class="card pad mt12" style="display:flex;align-items:center;gap:11px">' +
          '<div class="next-art">' + ic('play', 'sm') + '</div>' +
          '<div class="grow"><div class="k">' + t('nextLesson') + '</div><div style="font-size:12.5px;font-weight:700;margin-top:2px">' + nextT + '</div></div>' +
          '<button class="btn graphite sm" data-act="qnext" style="display:none"></button>' +
          (next ? '<button class="btn chrome sm" data-act="lesson" data-c="' + c.id + '" data-l="l' + (f.ch.n * 10 + f.n) + '" data-lk="0">' + t('next') + ic('arrowRight', 'xs') + '</button>' : '<span class="chip">' + t('noMore') + '</span>') +
        '</div></div>' +
      '<div class="tabpanel" data-panel="att" style="display:none">' +
        [['ملخص الشابتر — PDF', 'Chapter summary — PDF', '1.2 MB'], ['ورقة مسائل محلولة', 'Solved problems sheet', '840 KB'], ['شرح بالقلم على السبورة', 'Board notes', '2.4 MB']].map(function (a) {
          return '<div class="att"><span class="att-ic">' + ic('file', 'sm') + '</span><div class="grow"><div class="att-n">' + (isEn() ? a[1] : a[0]) + '</div><div class="att-s">PDF · ' + a[2] + '</div></div>' +
            '<button class="hd-b" data-act="soon" style="width:32px;height:32px">' + ic('download', 'sm') + '</button></div>';
        }).join('') + '</div>' +
      '<div class="tabpanel" data-panel="quiz" style="display:none">' +
        '<div class="card pad mt12"><div class="between"><div><div class="k">' + t('quiz') + '</div><div style="font-size:13px;font-weight:700;margin-top:2px">' + L(D.quiz, 'title') + '</div></div>' +
        '<span class="chip ac">' + ic('clock', 'xs') + '5 ' + (isEn() ? 'min' : 'دقايق') + '</span></div>' +
        '<button class="btn chrome block mt12" data-act="go" data-to="quiz">' + (isEn() ? 'Start quiz' : 'ابدأ الكويز') + ic('arrowRight', 'sm') + '</button></div></div>' +
      '<div class="tabpanel" data-panel="notes" style="display:none">' +
        '<textarea class="note-in mt12" id="note" placeholder="' + t('notesPh') + '"></textarea>' +
        '<button class="btn ghost block mt8" data-act="save-note">' + ic('check', 'sm') + t('saveNote') + '</button>' +
        '<div class="card pad mt12" style="padding:10px 12px"><div class="k">' + (isEn() ? 'Saved note' : 'ملاحظة محفوظة') + '</div>' +
        '<div class="muted" style="font-size:12px;margin-top:3px">' + (isEn() ? 'Coulomb law: F = k q1 q2 / r² — remember r is squared.' : 'قانون كولوم: ق = k ش١ ش٢ / r² — خد بالك r تربيع.') + '</div></div></div>' +
      '<div class="tabpanel" data-panel="rate" style="display:none">' +
        '<div class="card pad mt12" style="text-align:center"><div class="k">' + t('rate') + '</div>' +
        '<div class="stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<button class="star' + (i <= 4 ? ' on' : '') + '" data-act="star" data-n="' + i + '">' + ic('star') + '</button>'; }).join('') + '</div>' +
        '<div class="muted" style="font-size:11px">' + (isEn() ? 'Your rating helps other students' : 'تقييمك بيساعد طلبة تانية') + '</div></div></div>' +
      '<div class="tabpanel" data-panel="help" style="display:none">' +
        '<div class="card pad mt12"><div class="row g10"><span class="lr-ic">' + ic('headset') + '</span>' +
        '<div class="grow"><div class="lr-t">' + t('support') + '</div><div class="lr-s">' + t('support24') + '</div></div></div>' +
        '<button class="btn ghost block mt12" data-act="go" data-to="support">' + t('support') + ic('arrowRight', 'sm') + '</button></div></div>' +
      '<div class="card pad mt12"><div class="k">' + (isEn() ? 'IN THIS LESSON' : 'في الدرس ده') + '</div>' +
        ['قانون أوم وحساب التيار والمقاومة', 'تطبيقات على الدوائر البسيطة', '٣ مسائل محلولة خطوة بخطوة'].map(function (x, i) {
          return '<div class="pk-li" style="margin-top:7px">' + ic('check', 'xs') + (isEn() ? ['Ohm law: current, voltage, resistance', 'Simple circuit applications', '3 problems solved step by step'][i] : x) + '</div>';
        }).join('') + '</div>'
  };
};

VIEWS.quiz = function () {
  var q = D.quiz.qs[QS.i];
  var total = D.quiz.qs.length;
  var chosen = QS.answers[QS.i];
  return {
    title: t('quiz'), kicker: L(D.quiz, 'title'), sub: t('q1') + ' ' + num(QS.i + 1) + ' ' + t('of') + ' ' + num(total), back: true,
    right: '<button class="hd-b" data-act="go" data-to="course/c1">' + ic('x') + '</button>',
    html:
      '<div class="q-prog">' + D.quiz.qs.map(function (_, i) { return '<i class="' + (i <= QS.i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="card q-card"><div class="q-n">QUESTION ' + num(QS.i + 1) + ' / ' + num(total) + '</div>' +
        '<div class="q-t">' + L(q, 'q') + '</div>' +
        q.a.map(function (a, i) {
          return '<button class="opt' + (chosen === i ? ' sel' : '') + '" data-act="ans" data-q="' + QS.i + '" data-a="' + i + '">' +
            '<span class="opt-k">' + (isEn() ? 'ABCD'[i] : ['أ', 'ب', 'ج', 'د'][i]) + '</span><span class="opt-t">' + (isEn() ? q.aEn[i] : a) + '</span></button>';
        }).join('') + '</div>' +
      '<div class="row g8 mt16">' +
        '<button class="btn ghost' + (QS.i === 0 ? ' dimmed' : '') + '" ' + (QS.i === 0 ? '' : 'data-act="qprev"') + '>' + t('prev') + '</button>' +
        '<button class="btn chrome grow" data-act="qnext">' + (QS.i === total - 1 ? t('finish') : t('next')) + ic('arrowRight', 'sm') + '</button></div>' +
      '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'You can change your answer before finishing.' : 'تقدر تغيّر إجابتك قبل ما تخلّص.') + '</div>'
  };
};

VIEWS.quizresult = function () {
  var total = D.quiz.qs.length;
  var score = D.quiz.qs.reduce(function (s, q, i) { return s + (QS.answers[i] === q.ok ? 1 : 0); }, 0);
  var pct = Math.round(score / total * 100);
  return {
    title: t('result'), kicker: t('quiz'), sub: L(D.quiz, 'title'), back: true,
    html:
      '<div class="score-ring" style="--p:' + pct + '%"><div><b class="n">' + num(pct) + '%</b><span>' + num(score) + ' / ' + num(total) + ' ' + t('correct') + '</span></div></div>' +
      '<div style="text-align:center"><div style="font-size:15px;font-weight:800;margin-top:8px">' + (pct >= 66 ? (isEn() ? 'Great work' : 'شغل جميل') : (isEn() ? 'Keep practising' : 'كمّل تدريب')) + '</div>' +
      '<div class="muted" style="font-size:11.5px">' + (isEn() ? 'Chapter 2 · Static electricity' : 'الشابتر ٢ · الكهربية الساكنة') + '</div></div>' +
      '<div class="row g8 mt16"><button class="btn ghost grow" data-act="qretry">' + t('retry') + '</button>' +
        '<button class="btn chrome grow" data-act="go" data-to="course/c1">' + t('backToCourse') + '</button></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('eye', 'sm') + t('review') + '</div></div>' +
      D.quiz.qs.map(function (q, i) {
        var ok = QS.answers[i] === q.ok;
        return '<div class="rev"><div class="rev-q">' + num(i + 1) + '. ' + L(q, 'q') + '</div>' +
          '<div class="rev-a" style="color:' + (ok ? '#17856A' : '#B23A55') + '">' + ic(ok ? 'checkc' : 'x', 'xs') + t('yourAnswer') + ': ' + (QS.answers[i] == null ? '—' : (isEn() ? q.aEn[QS.answers[i]] : q.a[QS.answers[i]])) + '</div>' +
          (ok ? '' : '<div class="rev-a" style="color:var(--ink2)">' + ic('checkc', 'xs') + t('rightAnswer') + ': ' + (isEn() ? q.aEn[q.ok] : q.a[q.ok]) + '</div>') + '</div>';
      }).join('') + '</div>'
  };
};

VIEWS.teachers = function () {
  var mode = S.tmode || 'list';
  return {
    title: t('teachers'), kicker: t('platform'), sub: num(D.teachers.length) + ' ' + (isEn() ? 'instructors' : 'محاضر'),
    right: '<button class="hd-b" data-act="viewmode" data-mode="' + (mode === 'list' ? 'grid' : 'list') + '">' + ic(mode === 'list' ? 'grid' : 'sort') + '</button>',
    html:
      (mode === 'list'
        ? D.teachers.map(teacherRow).join('')
        : '<div class="t-grid mt12">' + D.teachers.map(function (x) {
            return '<div class="t-tile" data-act="openTeacher" data-id="' + x.id + '"><div class="t-av">' + esc(x.ini) + '</div>' +
              '<div class="t-n">' + esc(L(x, 'name')) + (x.verified ? ic('checkc', 'sm vb') : '') + '</div>' +
              '<div class="t-s">' + esc(L(x, 'subject')) + '</div>' +
              '<div class="t-m" style="justify-content:center">' + ic('star', 'xs') + '<span class="n">' + num(x.rating) + '</span></div></div>';
          }).join('') + '</div>')
  };
};
VIEWS.teachers = (function (orig) {
  return function (p, r) {
    var out = orig(p, r);
    out.right = '<button class="hd-b" data-act="viewmode2" data-mode="' + ((S.tmode || 'list') === 'list' ? 'grid' : 'list') + '">' + ic((S.tmode || 'list') === 'list' ? 'grid' : 'sort') + '</button>';
    return out;
  };
})(VIEWS.teachers);

VIEWS.teacher = function (p) {
  var x = teacher(p[0]) || D.teachers[0];
  var cs = D.courses.filter(function (c) { return c.teacher === x.id; });
  return {
    title: L(x, 'name'), kicker: t('teacher'), sub: L(x, 'subject') + ' · ' + L(x, 'dept'), back: true,
    right: '<button class="hd-b" data-act="soon">' + ic('share') + '</button>',
    html:
      '<div class="t-hero dark"><div class="t-av">' + esc(x.ini) + '</div>' +
        '<h2>' + esc(L(x, 'name')) + (x.verified ? ic('checkc', 'sm vb') : '') + '</h2>' +
        '<p>' + L(x, 'subject') + ' · ' + L(x, 'dept') + '</p>' +
        '<div class="kv"><div><b class="n">' + num(x.rating) + '</b><span>' + t('rating') + '</span></div>' +
          '<div><b class="n">' + num(x.students) + '</b><span>' + t('students') + '</span></div>' +
          '<div><b class="n">' + num(cs.length) + '</b><span>' + t('courses') + '</span></div></div></div>' +
      '<div class="row g8 mt12"><button class="btn chrome grow" data-act="soon">' + ic('plus', 'sm') + t('follow') + '</button>' +
        '<button class="btn ghost grow" data-act="go" data-to="support">' + ic('mail', 'sm') + t('email') + '</button></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('book', 'sm') + t('coursesOf') + ' ' + esc(L(x, 'name').split(' ')[1] || '') + '</div></div>' +
        (cs.length ? cs.map(courseRow).join('') : '<div class="empty">' + t('empty') + '</div>') + '</div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('star', 'sm') + t('reviews') + '</div></div>' +
        ['الشرح منظم جداً والأمثلة على المنهج بالظبط', 'أفضل محاضر شرح معايا في الفيزياء', 'المسائل المحلولة بعد كل درس هي الفرق'].map(function (rv, i) {
          return '<div class="card pad mt8" style="padding:12px"><div class="between"><b style="font-size:12px">' + (isEn() ? ['Very organised, examples match the syllabus', 'Best physics teacher I have had', 'Solved problems after each lesson make the difference'][i] : rv) + '</b>' +
            '<span class="rating">' + ic('star') + '5</span></div>' +
            '<div class="dim" style="font-size:10.5px;margin-top:3px">' + (isEn() ? 'Student' : 'طالب') + ' · ' + (isEn() ? '2 days ago' : 'من يومين') + '</div></div>';
        }).join('') + '</div>'
  };
};

VIEWS.packages = function () {
  return {
    title: t('packages'), kicker: t('browse'), sub: num(D.packages.length) + ' ' + (isEn() ? 'bundles' : 'باقة') + ' · ' + t('offer'),
    html:
      '<div class="offer"><div class="grow"><div class="offer-t">' + (isEn() ? 'Save up to 24% on bundles' : 'وفّر لحد ٢٤٪ مع الباقات') + '</div>' +
        '<div class="offer-s">' + (isEn() ? 'One payment, every course in the track' : 'دفعة واحدة وكل كورسات المسار مفتوحة') + '</div></div>' +
        '<span class="chip glass">−24%</span></div>' +
      D.packages.map(function (pk) {
        return '<article class="pk"><div class="pk-art"><span class="pk-chip"><span class="chip glass">' + L(pk, 'tag') + '</span></span>' + ic(pk.ic) + '</div>' +
          '<div class="pk-b"><div class="pk-t">' + L(pk, 't') + '</div><div class="pk-s">' + L(pk, 's') + '</div>' +
          '<div class="pk-list">' + (isEn() ? pk.itemsEn : pk.items).map(function (i) {
            return '<div class="pk-li">' + ic('check', 'xs') + i + '</div>';
          }).join('') + '</div>' +
          '<div class="pk-f"><div><div class="k">' + t('price') + '</div><div class="row g6" style="gap:7px;align-items:baseline">' + egp(pk.price) +
            '<span class="old">' + num(pk.old) + '</span></div></div>' +
            '<button class="btn chrome" data-act="enroll" data-id="' + pk.id + '">' + t('subscribePack') + '</button></div></div></article>';
      }).join('') +
      '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'Bundles unlock every chapter in the included courses.' : 'الباقة بتفتح كل الشابترات في الكورسات اللي جواها.') + '</div>'
  };
};

VIEWS.store = function () {
  return {
    title: t('store'), kicker: t('platform'), sub: num(D.products.length) + ' ' + (isEn() ? 'products' : 'منتج') + ' · ' + t('ship'),
    html:
      '<div class="grid2 mt12">' + D.products.map(function (p) {
        return '<div class="prod"><div class="prod-art">' + ic(p.ic) + '<span class="cv-chip" style="position:absolute;top:8px;inset-inline-start:8px"><span class="chip">' + t('product') + '</span></span></div>' +
          '<div class="prod-b"><div class="prod-t">' + L(p, 't') + '</div>' +
          '<div class="prod-p">' + egp(p.price) + '<button class="btn chrome sm" data-act="buy" data-id="' + p.id + '">' + t('buy') + '</button></div></div></div>';
      }).join('') + '</div>' +
      '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'Checkout is mocked — nothing is charged.' : 'الدفع وهمي في النموذج — مفيش أي خصم حقيقي.') + '</div>'
  };
};
