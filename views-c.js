/* ============================================================
   Views C — account · lists · wallet · settings · support · admin
   ============================================================ */
VIEWS.account = function () {
  var enrolled = D.courses.filter(function (c) { return isEnrolled(c.id); });
  return {
    title: t('account'), kicker: t('profile'), sub: t('grade'),
    right: '<button class="hd-b" data-act="go" data-to="settings">' + ic('settings') + '</button>',
    html:
      '<section class="acc-hero dark"><div class="acc-p"></div>' +
        '<div class="acc-row"><div class="acc-av">' + (isEn() ? 'A' : 'أ') + '</div>' +
          '<div class="grow"><div class="acc-n">' + t('student1') + '</div><div class="acc-s">' + t('grade') + '</div>' +
          '<div class="acc-s" style="opacity:.7">' + t('memberSince') + '</div></div>' +
          '<button class="hd-b" data-act="soon" style="background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2);color:#fff">' + ic('edit', 'sm') + '</button></div>' +
        '<div class="wallet-mini"><span style="width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:rgba(255,255,255,.12);color:#fff">' + ic('wallet', 'sm') + '</span>' +
          '<div class="grow"><div class="acc-s">' + t('balance') + '</div><b class="n">150 <span style="font-size:10px">' + t('egp') + '</span></b></div>' +
          '<button class="chip glass" data-act="go" data-to="wallet">' + t('topUp') + '</button></div>' +
      '</section>' +
      '<div class="tiles">' +
        [['myCourses', 'book', num(enrolled.length)], ['saved', 'bookmark', num(S.saved.length)], ['notifications', 'bell', num(D.notifs.filter(function (n) { return n.unread; }).length)], ['wallet', 'wallet', '150']].map(function (x) {
          return '<div class="tile" data-act="go" data-to="' + x[0] + '">' + ic(x[1]) + '<b>' + t(x[0]) + '</b><span class="n">' + x[2] + '</span></div>';
        }).join('') + '</div>' +
      '<div class="sec"><div class="card" style="padding:4px 8px">' +
        lr('layers', t('myCourses'), num(enrolled.length) + ' ' + (isEn() ? 'active' : 'كورس مفتوح'), 'myCourses') +
        lr('bookmark', t('saved'), num(S.saved.length) + ' ' + (isEn() ? 'saved' : 'محفوظ'), 'saved') +
        lr('settings', t('settings'), t('dark') + ' · ' + t('accent') + ' · ' + t('language'), 'settings') +
        lr('headset', t('support'), t('support24'), 'support') +
        lr('chart', t('admin'), t('adminOnly'), 'admin') +
        lr('info', t('aboutApp'), 'AL-KHOTWA · v1.0', '') + '</div></div>' +
      '<button class="btn ghost block mt16" data-act="logout" style="color:#B23A55">' + ic('logout', 'sm') + t('logout') + '</button>' +
      '<div class="foot"><div class="lp"><img src="logo-mark.png" alt=""></div>' + t('academy') + '</div>'
  };
};

VIEWS.myCourses = function () {
  var list = D.courses.filter(function (c) { return isEnrolled(c.id); });
  return {
    title: t('myCourses'), kicker: t('account'), sub: num(list.length) + ' ' + (isEn() ? 'courses' : 'كورس'), back: true, right: false,
    html: list.map(function (c) {
      return '<div class="card pad mt12" style="padding:11px">' +
        '<div class="row g10">' + '<div style="width:64px;flex:none">' + coverHTML(c) + '</div>' +
        '<div class="grow"><div style="font-size:12.5px;font-weight:700;line-height:1.5">' + L(c, 't') + '</div>' +
        '<div class="cc-m">' + esc(L(teacher(c.teacher), 'name')) + '</div>' +
        '<div class="prog"><i style="width:' + (c.progress || 12) + '%"></i></div>' +
        '<div class="between" style="margin-top:5px"><span class="dim" style="font-size:10px">' + num(c.progress || 12) + '% ' + t('progress') + '</span>' +
        '<button class="sec-a" data-act="go" data-to="course/' + c.id + '">' + t('continueC') + ic('chev', 'xs') + '</button></div></div></div></div>';
    }).join('') + '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'Demo account — two courses are active.' : 'حساب تجريبي — كورسين مفتوحين.') + '</div>'
  };
};

VIEWS.saved = function () {
  var list = D.courses.filter(function (c) { return isSaved(c.id); });
  return {
    title: t('saved'), kicker: t('account'), sub: num(list.length) + ' ' + (isEn() ? 'saved' : 'محفوظ'), back: true, right: false,
    html: list.length ? list.map(courseRow).join('') : '<div class="empty">' + ic('bookmark', 'lg') + '<div style="margin-top:8px">' + t('empty') + '</div></div>'
  };
};

VIEWS.notifications = function () {
  return {
    title: t('notifications'), kicker: t('account'), sub: num(D.notifs.filter(function (n) { return n.unread; }).length) + ' ' + (isEn() ? 'new' : 'جديد'), back: true,
    right: '<button class="hd-b" data-act="readall">' + ic('check', 'sm') + '</button>',
    html: '<div class="card mt12" style="padding:4px 6px">' + D.notifs.map(function (n) {
      return '<div class="lr" data-act="soon"><span class="lr-ic">' + ic(n.ic) + '</span><div class="grow"><div class="lr-t">' + L(n, 't') + '</div>' +
        '<div class="lr-s">' + L(n, 's') + '</div><div class="lr-s" style="opacity:.7">' + L(n, 'time') + '</div></div>' +
        (n.unread ? '<span style="width:7px;height:7px;border-radius:50%;background:var(--ac)"></span>' : '') + '</div>';
    }).join('') + '</div>'
  };
};

VIEWS.wallet = function () {
  return {
    title: t('wallet'), kicker: t('account'), sub: t('balance'), back: true, right: false,
    html:
      '<section class="hero dark" style="margin-top:14px"><div class="k" style="color:rgba(255,255,255,.45)">' + t('balance') + '</div>' +
        '<div style="display:flex;align-items:baseline;gap:6px;margin-top:4px"><b class="n" style="font-size:34px;font-weight:700;letter-spacing:-.03em">150</b><span style="font-size:12px;color:var(--on-dark2)">' + t('egp') + '</span></div>' +
        '<div class="row g8 mt12"><button class="btn chrome grow" data-act="soon">' + ic('plus', 'sm') + t('topUp') + '</button>' +
        '<button class="btn ghost grow" data-act="soon" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2);color:#fff">' + ic('card', 'sm') + (isEn() ? 'Card' : 'كارت') + '</button></div>' +
        '<div class="stats"><div class="stat"><b class="n">340</b><span>' + t('points') + '</span></div>' +
          '<div class="stat"><b class="n">25</b><span>' + t('toNext') + '</span></div>' +
          '<div class="stat"><b class="n">1</b><span>' + (isEn() ? 'free course' : 'كورس مجاني') + '</span></div></div></section>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('clock', 'sm') + t('history') + '</div></div>' +
        '<div class="card" style="padding:4px 6px">' + D.tx.map(function (x) {
          return '<div class="lr" data-act="soon"><span class="lr-ic">' + ic('card') + '</span><div class="grow"><div class="lr-t">' + L(x, 't') + '</div><div class="lr-s">' + L(x, 'time') + '</div></div>' +
            '<span class="n" dir="ltr" style="font-weight:700;font-size:12px;color:' + (x.v.indexOf('+') > -1 ? '#17856A' : 'var(--ink2)') + '">' + x.v + '</span></div>';
        }).join('') + '</div></div>' +
      '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'Wallet is mocked — no real balance.' : 'المحفظة وهمية في النموذج — مفيش رصيد حقيقي.') + '</div>'
  };
};

VIEWS.settings = function () {
  var accents = ['#3F6FB0', '#0E93A6', '#6B5BD2', '#17856A', '#B23A55', '#2B3037', '#8C959F'];
  return {
    title: t('settings'), kicker: t('account'), sub: t('appearance') + ' · ' + t('language'), back: true, right: false,
    html:
      '<div class="card pad mt12"><div class="k">' + t('appearance') + '</div>' +
        '<div class="set-row" style="padding-bottom:6px"><span class="lr-ic">' + ic('moon') + '</span>' +
          '<div class="grow"><div class="set-t">' + t('dark') + '</div><div class="set-s">' + (isEn() ? 'Graphite surfaces, chrome highlights' : 'أسطح جرافيت ولمعة كروم') + '</div></div>' +
          '<button class="toggle ' + (S.theme === 'dark' ? 'on' : '') + '" data-act="theme" aria-label="dark mode"><i></i></button></div>' +
        '<div class="hair" style="margin:10px 0"></div>' +
        '<div class="k">' + t('accent') + '</div>' +
        '<div class="sw">' + accents.map(function (a) {
          return '<button class="swatch ' + (S.accent === a ? 'on' : '') + '" style="background:' + a + ';color:' + a + '" data-act="accent" data-ac="' + a + '">' +
            (S.accent === a ? ic('check', 'sm') : '') + '</button>';
        }).join('') + '</div>' +
        '<div class="hair" style="margin:14px 0 10px"></div>' +
        '<div class="set-row" style="padding-top:0"><span class="lr-ic">' + ic('language') + '</span>' +
          '<div class="grow"><div class="set-t">' + t('language') + '</div><div class="set-s">' + (isEn() ? 'Interface language' : 'لغة الواجهة') + '</div></div>' +
          '<div class="seg mini"><button class="' + (!isEn() ? 'on' : '') + '" data-act="lang" data-lang="ar">ع</button>' +
          '<button class="' + (isEn() ? 'on' : '') + '" data-act="lang" data-lang="en">EN</button></div></div>' +
      '</div>' +
      '<div class="card pad mt12"><div class="k">' + t('notify') + '</div>' +
        [['bell', isEn() ? 'Lesson alerts' : 'تنبيه الدروس الجديدة'], ['card', isEn() ? 'Payment receipts' : 'إيصالات الدفع'], ['spark', isEn() ? 'Weekly progress' : 'تقرير أسبوعي']].map(function (x, i) {
          return '<div class="set-row"><span class="lr-ic">' + ic(x[0]) + '</span><div class="grow"><div class="set-t">' + x[1] + '</div></div>' +
            '<button class="toggle ' + (i < 2 ? 'on' : '') + '" data-act="toggle"><i></i></button></div>';
        }).join('') + '</div>' +
      '<div class="card mt12" style="padding:4px 8px">' + lr('info', t('aboutApp'), 'AL-KHOTWA · v1.0', '') + lr('shield', isEn() ? 'Privacy' : 'الخصوصية', '', '') + '</div>' +
      '<button class="btn ghost block mt16" data-act="logout" style="color:#B23A55">' + ic('logout', 'sm') + t('logout') + '</button>' +
      '<div class="foot">' + t('chrome') + '</div>'
  };
};

VIEWS.support = function () {
  return {
    title: t('support'), kicker: t('account'), sub: t('support24'), back: true, right: false,
    html:
      '<section class="sup-hero dark">' + ic('headset') +
        '<h2>' + t('support') + '</h2><p>' + (isEn() ? 'Tell us what is stuck — a lesson, a payment, or a locked chapter. We answer within an hour.' : 'قولنا إيه اللي واقف معاك — درس، دفع، أو شابتر مقفول. بنرد في خلال ساعة.') + '</p></section>' +
      '<div class="row g8 mt12">' +
        '<button class="btn chrome grow" data-act="soon">' + ic('phone', 'sm') + t('callUs') + '</button>' +
        '<button class="btn ghost grow" data-act="soon">' + ic('mail', 'sm') + t('whatsapp') + '</button></div>' +
      '<div class="card pad mt12"><div class="k">' + t('typeMsg') + '</div>' +
        '<textarea class="note-in mt8" id="msg" placeholder="' + t('typeMsg') + '"></textarea>' +
        '<div class="row between mt8"><button class="chip" data-act="soon">' + ic('plus', 'xs') + t('attachQ') + '</button>' +
        '<button class="btn graphite sm" data-act="send">' + ic('arrowRight', 'sm') + t('send') + '</button></div></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('info', 'sm') + t('faq') + '</div></div>' +
        '<div class="card" style="padding:4px 8px">' +
        [['الشابتر مقفول رغم إني دفعت', 'Chapter locked after payment'], ['الدرس مش بيفتح على الآيفون', 'Lesson will not open on iPhone'], ['عايز أسترد فلوسي', 'Refund request']].map(function (f) {
          return lr('file', isEn() ? f[1] : f[0], '', '');
        }).join('') + '</div></div>' +
      '<div class="hint mt12">' + ic('shield', 'xs') + (isEn() ? 'Demo support — messages are not sent.' : 'الدعم وهمي في النموذج — الرسائل مش بتتبعت.') + '</div>'
  };
};

VIEWS.admin = function () {
  var bars = [38, 52, 44, 61, 55, 72, 68];
  return {
    title: t('admin'), kicker: t('platform'), sub: t('adminOnly'), back: true,
    right: '<button class="hd-b" data-act="soon">' + ic('sort') + '</button>',
    html:
      '<div class="kpis">' +
        [['kpiStudents', '1,284', '+8.2%'], ['kpiRevenue', '84,300', '+12.4%'], ['kpiCourses', '12', '+2'], ['kpiRate', '68%', '+3.1%']].map(function (k) {
          return '<div class="kpi"><span>' + t(k[0]) + '</span><b class="n">' + k[1] + (k[0] === 'kpiRevenue' ? ' <small>' + t('egp') + '</small>' : '') + '</b>' +
            '<span class="up">' + ic('arrowUp', 'xs') + k[2] + '</span></div>';
        }).join('') + '</div>' +
      '<div class="card pad mt12"><div class="between"><div><div class="k">' + t('kpiRevenue') + '</div><div style="font-size:15px;font-weight:800;margin-top:2px">' + num(84300) + ' ' + t('egp') + '</div></div>' +
        '<span class="chip ac">' + t('month') + '</span></div>' +
        '<div class="chart">' + bars.map(function (b, i) { return '<div class="' + (i === bars.length - 1 ? '' : 'mut') + '" style="height:' + b + '%"></div>'; }).join('') + '</div>' +
        '<div class="chart-x">' + ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div></div>' +
      '<div class="sec"><div class="sec-h"><div class="sec-t">' + ic('users', 'sm') + t('latestStudents') + '</div>' +
        '<button class="sec-a" data-act="soon">' + t('viewAll') + ic('chev', 'xs') + '</button></div>' +
        '<div class="card pad" style="padding:8px 12px"><div class="tbl">' + D.students.map(function (s) {
          return '<div class="tbl-r"><span class="tbl-av">' + esc((L(s, 'n') || ' ').slice(0, 1)) + '</span>' +
            '<div class="tbl-n"><b>' + L(s, 'n') + '</b><span>' + L(s, 'g') + '</span></div>' +
            '<span class="pill-s ' + s.k + '">' + L(s, 'st') + '</span></div>';
        }).join('') + '</div></div></div>' +
      '<div class="hint mt12">' + ic('info', 'xs') + (isEn() ? 'Demo numbers — the admin dashboard is a light view only.' : 'أرقام تجريبية — لوحة الأدمن عرض خفيف بس.') + '</div>'
  };
};
