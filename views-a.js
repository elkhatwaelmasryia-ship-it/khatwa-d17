/* ============================================================
   Views A — splash · auth · home · courses · course
   ============================================================ */
VIEWS.splash = function () {
  return { bare: true, html:
    '<div class="splash">' +
      '<div class="sp-top"><span class="sp-mark">AL-KHOTWA</span><span class="sp-mark">' + t('chrome') + '</span></div>' +
      '<div class="sp-mid">' +
        '<div class="sp-plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>' +
        '<div><div class="sp-name">' + t('academy') + '</div><div class="sp-tag">' + t('splashTag') + '</div></div>' +
      '</div>' +
      '<div class="sp-bot">' +
        '<button class="btn chrome lg block" data-act="splash">' + t('enter') + ic('arrowRight', 'sm') + '</button>' +
        '<button class="sp-skip" data-act="go" data-to="home">' + (isEn() ? 'Skip intro' : 'تخطي وادخل على الرئيسية') + '</button>' +
        '<div class="sp-meta"><span>EST. 2026</span><span>CAIRO · EGYPT</span><span>' + t('platformTag') + '</span></div>' +
      '</div>' +
    '</div>' };
};

VIEWS.auth = function () {
  var roles = [['student', 'user'], ['parent', 'users'], ['lecturer', 'award']];
  return {
    nobb: true,
    title: t('login'), kicker: t('platform'), sub: t('academy'), back: true,
    right: '<button class="hd-b" data-act="lang" data-lang="' + (isEn() ? 'ar' : 'en') + '">' + ic('globe') + '</button>',
    html:
      '<div class="auth">' +
        '<div class="auth-top"><div class="lp" style="width:46px;height:46px;border-radius:14px"><img src="logo-mark.png" alt=""></div>' +
          '<div><div class="auth-h">' + (isEn() ? 'Welcome to Khotwa' : 'أهلاً بيك في الخطوة') + '</div>' +
          '<div class="auth-p">' + t('role') + ' · ' + t('splashTag') + '</div></div></div>' +
        '<div class="roles">' + roles.map(function (r) {
          return '<div class="role' + (S.role === r[0] ? ' on' : '') + '" data-act="role" data-role="' + r[0] + '">' + ic(r[1]) +
            '<b>' + t(r[0]) + '</b><span>' + r[0].toUpperCase() + '</span></div>';
        }).join('') + '</div>' +
        '<div class="seg mt16"><button class="on" data-act="auth-tab" data-tab="login">' + t('login') + '</button>' +
          '<button data-act="auth-tab" data-tab="signup">' + t('signup') + '</button></div>' +
        '<form id="auth-form" data-mode="login" onsubmit="return false">' +
          '<div id="signup-extra" style="display:none">' +
            '<div class="field"><label>' + t('name') + '</label><input class="inp" placeholder="' + t('student1') + '"></div>' +
            '<div class="field"><label>' + t('phone') + '</label><input class="inp" inputmode="tel" placeholder="01X XXXX XXXX"></div>' +
          '</div>' +
          '<div class="field"><label>' + t('emailPh') + '</label><input class="inp" inputmode="email" placeholder="ahmed@example.com"></div>' +
          '<div class="field"><label>' + t('pass') + '</label><input class="inp" type="password" placeholder="••••••••"></div>' +
          '<div class="hint">' + ic('shield', 'xs') + t('demoNote') + '</div>' +
          '<button class="btn chrome lg block mt16" data-act="auth-submit">' + t('login') + ic('arrowRight', 'sm') + '</button>' +
          '<div class="between mt12"><button class="sec-a" data-act="soon">' + t('forgot') + '</button>' +
            '<span class="dim" style="font-size:11px">' + t('haveAcc') + '</span></div>' +
        '</form>' +
        '<div class="hair"></div>' +
        '<div class="row g8" style="justify-content:center">' +
          '<span class="chip">Apple</span><span class="chip">Google</span><span class="chip">' + ic('mail', 'xs') + 'Email</span>' +
        '</div>' +
      '</div>'
  };
};

VIEWS.home = function () {
  var cw = course('c1');
  var hot = [D.courses[0], D.courses[1], D.courses[2]];
  var news = [D.courses[5], D.courses[3]];
  var packs = D.packages;
  return {
    title: t('home'), kicker: t('platform'), sub: t('academy') + ' · ' + t('grade'),
    right: '<button class="hd-b" data-act="go" data-to="notifications" style="position:relative">' + ic('bell') +
      '<span style="position:absolute;top:7px;inset-inline-end:8px;width:6px;height:6px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 2px var(--bg1)"></span></button>',
    html:
      '<section class="hero dark">' +
        '<div class="hero-top"><div><div class="hero-hi">' + t('hi') + '</div><div class="hero-name">' + t('student1') + '</div></div>' +
          '<div class="hero-av">' + (isEn() ? 'A' : 'أ') + '</div></div>' +
        '<div class="hero-cw" data-act="go" data-to="lesson/c1/l4">' +
          '<div class="cw-art">' + ic('atom') + '</div>' +
          '<div class="grow"><div class="k" style="color:rgba(255,255,255,.45)">' + t('resume') + '</div>' +
            '<div class="cw-t">' + (isEn() ? 'Chapter 2 · Coulomb law' : 'الشابتر ٢ · قانون كولوم') + '</div>' +
            '<div class="cw-s">' + (isEn() ? 'Physics — Grade 12 · 62%' : 'الفيزياء — الثالث الثانوي · ٦٢٪') + '</div></div>' +
          '<div class="cw-play">' + ic('play') + '</div></div>' +
        '<div class="pbar"><i style="width:62%"></i></div>' +
        '<div class="stats">' +
          '<div class="stat"><b class="n">24.5</b><span>' + t('statsHours') + '</span></div>' +
          '<div class="stat"><b class="n">18</b><span>' + t('statsLessons') + '</span></div>' +
          '<div class="stat"><b class="n">340<small>/365</small></b><span>' + t('statsPoints') + '</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('spark', 'sm') + t('mostWanted') + '</div>' +
        '<button class="sec-a" data-act="go" data-to="courses">' + t('viewAll') + ic('chev', 'xs') + '</button></div>' +
        '<div class="hscroll">' + hot.map(courseCard).join('') + '</div></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('layers', 'sm') + t('packages') + '</div>' +
        '<button class="sec-a" data-act="go" data-to="packages">' + t('viewAll') + ic('chev', 'xs') + '</button></div>' +
        '<div class="hscroll">' + packs.map(function (p) {
          return '<article class="cc" style="width:268px" data-act="go" data-to="packages">' +
            '<div class="cv" style="aspect-ratio:16/8"><span class="cv-chip"><span class="chip glass">' + L(p, 'tag') + '</span></span>' + ic(p.ic, 'cv-ic') +
            '<span class="cv-tag">BUNDLE</span></div>' +
            '<div class="cc-body"><div class="cc-t" style="height:auto">' + L(p, 't') + '</div>' +
            '<div class="cc-m">' + esc(L(p, 's')) + '</div>' +
            '<div class="cc-f">' + egp(p.price) + '<span class="old">' + num(p.old) + '</span></div></div></article>';
        }).join('') + '</div></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('users', 'sm') + t('teachers') + '</div>' +
        '<button class="sec-a" data-act="go" data-to="teachers">' + t('viewAll') + ic('chev', 'xs') + '</button></div>' +
        D.teachers.slice(0, 3).map(teacherRow).join('') + '</div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('book', 'sm') + t('store') + '</div>' +
        '<button class="sec-a" data-act="go" data-to="store">' + t('viewAll') + ic('chev', 'xs') + '</button></div>' +
        '<div class="grid2">' + D.products.slice(0, 2).map(function (p) {
          return '<div class="prod" data-act="go" data-to="store"><div class="prod-art">' + ic(p.ic) + '</div>' +
            '<div class="prod-b"><div class="prod-t">' + L(p, 't') + '</div><div class="prod-p">' + egp(p.price) + '</div></div></div>';
        }).join('') + '</div></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('spark', 'sm') + t('newCourses') + '</div></div>' +
        news.map(courseRow).join('') + '</div>' +
      '<div class="foot"><div class="lp"><img src="logo-mark.png" alt=""></div>' + t('academy') + '<br>AL-KHOTWA ACADEMY · CAIRO</div>'
  };
};

VIEWS.courses = function () {
  var depts = ['all', 'ثانوي', 'تمريض', 'برمجة', 'لغات'];
  var deptEn = { all: 'all', 'ثانوي': 'Secondary', 'تمريض': 'Nursing', 'برمجة': 'Programming', 'لغات': 'Languages' };
  var q = (S.q || '').toLowerCase();
  var dept = S.dept || 'all';
  var sort = S.sort || 'new';
  var list = D.courses.filter(function (c) {
    var okD = dept === 'all' || c.dept === dept;
    var hay = (c.t + ' ' + c.tEn + ' ' + teacher(c.teacher).name + ' ' + teacher(c.teacher).nameEn + ' ' + c.tag).toLowerCase();
    return okD && (!q || hay.indexOf(q) > -1);
  });
  if (sort === 'price') list.sort(function (a, b) { return a.price - b.price; });
  if (sort === 'rating') list.sort(function (a, b) { return b.rating - a.rating; });
  var mode = S.viewmode || 'grid';
  var body = list.map(mode === 'grid' ? courseCard : courseRow).join('') || '<div class="empty">' + t('empty') + '</div>';
  return {
    title: t('courses'), kicker: t('browse'), sub: num(list.length) + ' ' + t('results') + ' · ' + t('allDepts'),
    right: '<button class="hd-b" data-act="viewmode" data-mode="' + (mode === 'grid' ? 'list' : 'grid') + '">' + ic(mode === 'grid' ? 'sort' : 'grid') + '</button>',
    html:
      '<div class="row g8 mt12"><div class="grow" style="position:relative"><input id="q" class="inp" placeholder="' + t('search') + '" value="' + esc(S.q || '') + '" style="padding-inline-start:40px">' +
        '<span style="position:absolute;inset-inline-start:13px;top:14px;color:var(--ink3)">' + ic('search', 'sm') + '</span></div>' +
        '<button class="hd-b" data-act="soon" aria-label="' + t('filters') + '">' + ic('filter') + '</button></div>' +
      '<div class="tabs" style="margin-top:12px">' + depts.map(function (d) {
        return '<button class="tab' + (dept === d ? ' on' : '') + '" data-act="dept" data-dept="' + d + '">' + (isEn() ? deptEn[d] : (d === 'all' ? t('allDepts') : d)) + '</button>';
      }).join('') + '</div>' +
      '<div class="between mt12"><span class="mono">' + num(list.length) + ' ' + t('results') + '</span>' +
        '<div class="row g4">' +
          ['new', 'price', 'rating'].map(function (s) {
            return '<button class="tab' + (sort === s ? ' on' : '') + '" data-act="sort" data-sort="' + s + '" style="padding:6px 10px;font-size:10.5px">' + t('sort' + s.charAt(0).toUpperCase() + s.slice(1)) + '</button>';
          }).join('') + '</div></div>' +
      '<div id="list" class="' + (mode === 'grid' ? 'grid2' : '') + ' mt12">' + body + '</div>'
  };
};

VIEWS.course = function (p) {
  var c = course(p[0]) || D.courses[0];
  var tx = teacher(c.teacher);
  var enrolled = isEnrolled(c.id) || c.free;
  var chs = c.chapters.map(function (ch) {
    var unlocked = enrolled || ch.n === 1;
    var done = ch.les.filter(function (l) { return l.st === 'done'; }).length;
    return '<div class="chap ' + (unlocked ? 'open' : 'locked') + ' ' + (ch.n === 1 ? 'exp' : '') + '">' +
      '<button class="chap-h" data-act="' + (unlocked ? 'chap' : 'soon-lock') + '"><span class="chap-n">' + num(ch.n) + '</span>' +
        '<div class="grow"><div class="chap-t">' + L(ch, 't') + '</div>' +
          '<div class="chap-s">' + num(ch.les.length) + ' ' + t('lesson') + ' · ' + num(done) + ' ' + t('completed') +
          (unlocked ? '' : ' · ' + ic('lock', 'xs')) + '</div></div>' +
        (unlocked ? ic('down', 'sm chev') : '<span class="chip lock">' + ic('lock', 'xs') + t('locked') + '</span>') + '</button>' +
      '<div class="chap-b">' + ch.les.map(function (l, i) {
        var lk = !enrolled && l.st === 'lk';
        return '<button class="les ' + (l.st === 'done' ? 'done' : '') + ' ' + (lk ? 'lk' : '') + '" data-act="lesson" data-c="' + c.id + '" data-l="l' + (ch.n * 10 + i) + '" data-lk="' + (lk ? 1 : 0) + '">' +
          '<span class="les-n">' + (l.st === 'done' ? ic('check', 'xs') : (lk ? ic('lock', 'xs') : num(i + 1))) + '</span>' +
          '<span class="les-t">' + L(l, 't') + '</span>' +
          '<span class="les-d">' + ic('clock', 'xs') + l.d + '</span></button>';
      }).join('') + '</div></div>';
  }).join('');
  return {
    title: L(c, 't'), kicker: L(c, 'dept'), kicker2: t('chapters'), sub: esc(L(tx, 'name')) + ' · ' + num(c.lessons) + ' ' + t('lesson'),
    back: true,
    right: '<button class="hd-b ' + (isSaved(c.id) ? 'ac' : '') + '" data-act="bookmark" data-id="' + c.id + '">' + ic('bookmark') + '</button>',
    html:
      '<div class="ban">' + coverHTML(c) + '<div class="ban-in"><div class="ban-h">' + L(c, 't') + '</div>' +
        '<div class="ban-m"><span>' + esc(L(tx, 'name')) + '</span><i class="dot"></i><span>' + num(c.lessons) + ' ' + t('lesson') + '</span><i class="dot"></i><span>' + num(c.hours) + ' ' + t('hours') + '</span>' +
        '<i class="dot"></i><span class="rating" style="color:#fff">' + ic('star') + num(c.rating) + '</span></div></div></div>' +
      '<div class="kv"><div><b class="n">' + num(c.lessons) + '</b><span>' + t('lesson') + '</span></div>' +
        '<div><b class="n">' + num(c.hours) + '</b><span>' + t('hours') + '</span></div>' +
        '<div><b class="n">' + num(c.rating) + '</b><span>' + t('rating') + ' · ' + num(c.reviews) + '</span></div></div>' +
      '<div class="card pad mt12" style="padding:6px">' + teacherRow(tx) + '</div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('layers', 'sm') + t('content') + '</div>' +
        '<span class="lbl">' + num(c.chapters.length) + ' ' + (isEn() ? 'chapters' : 'شابتر') + '</span></div>' +
        (enrolled ? '' : '<div class="chip ac" style="margin-bottom:8px">' + ic('lock', 'xs') + t('lockedNote') + '</div>') + chs + '</div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('info', 'sm') + t('about') + '</div></div>' +
        '<div class="card pad"><div class="muted" style="font-size:12.5px;line-height:1.9">' +
        (isEn() ? 'A full course built on the ministry syllabus, recorded lesson by lesson with solved problems, a chapter quiz after every unit and a printed summary.'
                : 'كورس كامل مبني على منهج الوزارة، مشروح درس بدرس مع حل مسائل، وكويز بعد كل شابتر، وملخص مطبوع بيوصلك لحد البيت.') + '</div></div></div>' +
      '<div class="buybar"><div class="buybar-in"><div class="grow"><div class="k">' + t('price') + '</div>' +
        (enrolled ? '<span class="badge-sub">' + ic('checkc', 'sm') + t('subscribed') + '</span>' : egp(c.price)) + '</div>' +
        (enrolled
          ? '<button class="btn graphite" data-act="go" data-to="lesson/' + c.id + '/l21">' + ic('play', 'sm') + t('continueC') + '</button>'
          : '<button class="btn chrome" data-act="enroll" data-id="' + c.id + '">' + t('subscribe') + ic('arrowRight', 'sm') + '</button>') +
        '</div></div>'
  };
};
