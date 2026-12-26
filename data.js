/* ============================================================
   CHROME · d17 — icons, strings, demo data
   ============================================================ */
window.ICONS = {
  home:'<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-3.5v-6h-6v6H5.5A1.5 1.5 0 0 1 4 19z"/>',
  book:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  spark:'<path d="M12 3.5l1.7 4.6 4.8 1.7-4.8 1.7L12 16.1l-1.7-4.6L5.5 9.8l4.8-1.7z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  layers:'<path d="M12 3.8 3.8 8 12 12.2 20.2 8z"/><path d="M3.8 12.4 12 16.6l8.2-4.2"/><path d="M3.8 16.6 12 20.8l8.2-4.2"/>',
  user:'<circle cx="12" cy="8.2" r="3.7"/><path d="M4.8 20c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6"/>',
  users:'<circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.4c.5-3.3 3.1-5.2 6.2-5.2s5.7 1.9 6.2 5.2"/><path d="M16.4 5.2a3.2 3.2 0 0 1 0 6.1"/><path d="M18.2 14.6c2 .6 3.2 2.2 3.5 4.4"/>',
  search:'<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20 20"/>',
  filter:'<path d="M4 6.5h16"/><path d="M7 12h10"/><path d="M10 17.5h4"/>',
  sort:'<path d="M8 4v14"/><path d="M5 15l3 3 3-3"/><path d="M16 20V6"/><path d="M13 9l3-3 3 3"/>',
  chev:'<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  down:'<path d="M5.5 9.5 12 16l6.5-6.5"/>',
  up:'<path d="M5.5 14.5 12 8l6.5 6.5"/>',
  back:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  lock:'<rect x="4.8" y="10.2" width="14.4" height="10" rx="2.4"/><path d="M8.4 10.2V7.8a3.6 3.6 0 0 1 7.2 0v2.4"/>',
  unlock:'<rect x="4.8" y="10.2" width="14.4" height="10" rx="2.4"/><path d="M8.4 10.2V7.8a3.6 3.6 0 0 1 6.8-1.6"/>',
  play:'<path d="M8 5.4 18.4 12 8 18.6z"/>',
  check:'<path d="M5 12.8 9.6 17.4 19 8"/>',
  checkc:'<circle cx="12" cy="12" r="8.4"/><path d="M8.4 12.2 11 14.8l4.8-5"/>',
  clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3.2 1.9"/>',
  star:'<path d="M12 3.6l2.6 5.5 5.9.8-4.3 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.5 9.9l5.9-.8z"/>',
  bookmark:'<path d="M6.5 4.8h11a1 1 0 0 1 1 1V20l-6.5-4.2L5.5 20V5.8a1 1 0 0 1 1-1z"/>',
  bell:'<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z"/><path d="M9.8 19a2.3 2.3 0 0 0 4.4 0"/>',
  wallet:'<rect x="3.5" y="6" width="17" height="12.5" rx="2.6"/><path d="M3.5 10h17"/><circle cx="16.5" cy="14" r="1.1"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M4.6 7.9l1.9 1.1M17.5 15l1.9 1.1M4.6 16.1l1.9-1.1M17.5 9l1.9-1.1"/>',
  headset:'<path d="M4.8 14v-2a7.2 7.2 0 0 1 14.4 0v2"/><rect x="3.2" y="13.6" width="4" height="6" rx="1.6"/><rect x="16.8" y="13.6" width="4" height="6" rx="1.6"/><path d="M18.8 19.6v.4a2 2 0 0 1-2 2h-3"/>',
  chart:'<path d="M4 19.5h16"/><rect x="5.5" y="11" width="3.4" height="6" rx="1"/><rect x="10.3" y="6.5" width="3.4" height="10.5" rx="1"/><rect x="15.1" y="13.5" width="3.4" height="3.5" rx="1"/>',
  video:'<rect x="3.2" y="6.2" width="12.6" height="11.6" rx="2.4"/><path d="M15.8 10.6 20.8 8v8l-5-2.6z"/>',
  file:'<path d="M13.5 3.8H7a1.6 1.6 0 0 0-1.6 1.6v13.2A1.6 1.6 0 0 0 7 20.2h10a1.6 1.6 0 0 0 1.6-1.6V8.9z"/><path d="M13.4 3.9v5h5"/>',
  download:'<path d="M12 4v10.5"/><path d="M8 11l4 4 4-4"/><path d="M4.8 19.2h14.4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  moon:'<path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2z"/>',
  globe:'<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.2 2.4 3.3 5.3 3.3 8.4S14.2 18 12 20.4c-2.2-2.4-3.3-5.3-3.3-8.4S9.8 6 12 3.6z"/>',
  share:'<path d="M8.6 13.4 15.4 9"/><path d="M8.6 10.6 15.4 15"/><circle cx="6.2" cy="12" r="2.4"/><circle cx="17.8" cy="7.6" r="2.4"/><circle cx="17.8" cy="16.4" r="2.4"/>',
  x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  shield:'<path d="M12 3.6 5 6.2v5.4c0 4 3 7.4 7 8.8 4-1.4 7-4.8 7-8.8V6.2z"/><path d="M9.2 12.2 11.4 14.4l3.6-4"/>',
  calendar:'<rect x="3.8" y="5.4" width="16.4" height="14.4" rx="2.4"/><path d="M3.8 10h16.4"/><path d="M8.4 3.6v3.4M15.6 3.6v3.4"/>',
  card:'<rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.6"/><path d="M3.2 10.2h17.6"/>',
  gift:'<rect x="3.8" y="9.4" width="16.4" height="10.4" rx="1.8"/><path d="M3.8 9.4h16.4"/><path d="M12 9.4v10.4"/><path d="M12 9.4S10.6 4 8 4a2.4 2.4 0 0 0 0 5.4z"/><path d="M12 9.4S13.4 4 16 4a2.4 2.4 0 0 1 0 5.4z"/>',
  atom:'<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
  heart:'<path d="M12 20s-7.4-4.4-7.4-9.4A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.4 3c0 5-7.4 9.4-7.4 9.4z"/>',
  flask:'<path d="M9.4 3.8h5.2"/><path d="M10.2 3.8v5.4L5.6 18a2 2 0 0 0 1.8 2.9h9.2a2 2 0 0 0 1.8-2.9l-4.6-8.8V3.8"/><path d="M7.6 14.6h8.8"/>',
  code:'<path d="M8.6 8.4 4.4 12l4.2 3.6"/><path d="M15.4 8.4 19.6 12l-4.2 3.6"/><path d="M13.4 5.4 10.6 18.6"/>',
  language:'<path d="M4 6.2h9"/><path d="M8.4 4v2.2"/><path d="M10.8 6.2c-.6 4-3.2 7-6.6 8.4"/><path d="M6 10.4c1.2 2.2 3 3.8 5.2 4.6"/><path d="M12.6 19.6l3.4-8.6 3.4 8.6"/><path d="M13.9 16.4h4.2"/>',
  award:'<circle cx="12" cy="9.6" r="5.4"/><path d="M8.6 14.2 7.4 20.4l4.6-2.4 4.6 2.4-1.2-6.2"/>',
  logout:'<path d="M14.4 4.8H6.6A1.8 1.8 0 0 0 4.8 6.6v10.8a1.8 1.8 0 0 0 1.8 1.8h7.8"/><path d="M17.4 8.4 21 12l-3.6 3.6"/><path d="M10.4 12H21"/>',
  edit:'<path d="M4.6 19.4h4l10-10a2.3 2.3 0 0 0-3.2-3.2l-10 10z"/><path d="M13.8 7.4l2.8 2.8"/>',
  trash:'<path d="M5.4 7.4h13.2"/><path d="M9.4 7.4V5.2h5.2v2.2"/><path d="M7 7.4l.9 12a1.6 1.6 0 0 0 1.6 1.4h5a1.6 1.6 0 0 0 1.6-1.4l.9-12"/>',
  eye:'<path d="M2.6 12S6 6.4 12 6.4 21.4 12 21.4 12 18 17.6 12 17.6 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>',
  info:'<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.2"/><path d="M12 8.1v.1"/>',
  mail:'<rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.4"/><path d="M4 7l8 6 8-6"/>',
  phone:'<path d="M8.2 4.6 10 8.4l-2 2a10 10 0 0 0 5.6 5.6l2-2 3.8 1.8v3a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.4 6.8a2 2 0 0 1 2-2.2z"/>',
  arrowUp:'<path d="M12 19V5"/><path d="M6.5 10.5 12 5l5.5 5.5"/>',
  arrowRight:'<path d="M5 12h14"/><path d="M13.5 6.5 19 12l-5.5 5.5"/>',
  dot:'<circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
  cpu:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.6v2.4M14 3.6v2.4M10 18v2.4M14 18v2.4M3.6 10h2.4M3.6 14h2.4M18 10h2.4M18 14h2.4"/>',
  expand:'<path d="M9 4.6H4.6V9"/><path d="M15 4.6h4.4V9"/><path d="M15 19.4h4.4V15"/><path d="M9 19.4H4.6V15"/>',
  pin:'<path d="M12 21s6.4-5.6 6.4-10.2A6.4 6.4 0 0 0 5.6 10.8C5.6 15.4 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.3"/>'
};
window.ic = function (n, cls) {
  var p = ICONS[n] || ICONS.dot;
  return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
};

/* ---------------- strings ---------------- */
window.I18N = {
  ar: {
    home:'الرئيسية', courses:'الكورسات', packages:'الباقات', account:'الحساب', store:'المتجر',
    teachers:'المحاضرون', myCourses:'كورساتي', saved:'المحفوظات', notifications:'الإشعارات',
    wallet:'المحفظة', settings:'الإعدادات', support:'الدعم', admin:'لوحة الأدمن', quiz:'الكويز',
    platform:'المنصة', academy:'الخطوة أكاديمي',
    hi:'أهلاً بيك', continueW:'أكمل المشاهدة', resume:'كمّل من حيث وقفت',
    statsHours:'ساعة مشاهدة', statsLessons:'درس مكتمل', statsPoints:'نقطة خطوة',
    viewAll:'الكل', mostWanted:'الأكثر طلباً', newCourses:'كورسات جديدة', browse:'تصفح',
    search:'ابحث عن كورس أو محاضر', filters:'فلاتر', sort:'ترتيب', all:'الكل',
    results:'نتيجة', lesson:'درس', hours:'ساعة', rating:'تقييم', subscribe:'اشترك في الكورس',
    subscribed:'أنت مشترك', free:'مجاني', locked:'مقفول', open:'مفتوح', chapters:'الشابترات',
    content:'محتوى الكورس', about:'عن الكورس', teacher:'المحاضر', reviews:'تقييمات الطلاب',
    price:'السعر', buy:'اشتري', details:'تفاصيل', save:'حفظ', saved2:'اتحفظ',
    nextLesson:'الدرس التالي', attachments:'مرفقات', notes:'ملاحظات', rate:'التقييم',
    markDone:'تمّيت الدرس', done:'تم', noMore:'مفيش دروس تانية دلوقتي',
    q1:'سؤال', of:'من', next:'التالي', prev:'السابق', finish:'إنهاء الكويز',
    result:'النتيجة', review:'مراجعة', correct:'صح', wrong:'غلط', retry:'حاول تاني',
    backToCourse:'رجوع للكورس', yourAnswer:'إجابتك', rightAnswer:'الإجابة الصح',
    list:'قائمة', grid:'شبكة', coursesOf:'كورسات', students:'طالب', follow:'متابعة',
    subscribePack:'اشترك في الباقة', packIncludes:'الباقة فيها', offer:'عرض',
    cart:'أضف للسلة', outOfStock:'قريبًا', product:'منتج', egp:'ج.م',
    profile:'الملف الشخصي', balance:'رصيد المحفظة', topUp:'شحن', history:'آخر العمليات',
    appearance:'المظهر', dark:'الوضع الليلي', accent:'لون الأكسنت', language:'اللغة',
    notify:'الإشعارات', motion:'تقليل الحركة', aboutApp:'عن المنصة', logout:'تسجيل الخروج',
    comingSoon:'قريبًا', sent:'تم إرسال رسالتك', typeMsg:'اكتب رسالتك', send:'إرسال',
    faq:'أسئلة متكررة', callUs:'اتصل بينا', whatsapp:'واتساب', email:'إيميل',
    kpiStudents:'طلاب نشطين', kpiRevenue:'إيرادات الشهر', kpiCourses:'كورسات منشورة', kpiRate:'معدل الإتمام',
    latestStudents:'آخر الطلاب', month:'الشهر', adminOnly:'نسخة تجريبية للعرض', open2:'فتح',
    empty:'مفيش حاجة هنا لسه', markAll:'تحديد الكل كمقروء', noNotif:'مفيش إشعارات جديدة',
    points:'نقطة', toNext:'للكورس المجاني', total:'الإجمالي', discount:'خصم',
    role:'اختار دورك', student:'طالب', parent:'ولي أمر', lecturer:'محاضر',
    login:'دخول', signup:'حساب جديد', emailPh:'البريد الإلكتروني', pass:'كلمة السر',
    name:'الاسم', phone:'رقم الموبايل', enter:'يلا نبدأ', haveAcc:'عندك حساب؟', newAcc:'لسه جديد؟',
    demoNote:'دخول تجريبي — مفيش تحقق حقيقي', forgot:'نسيت كلمة السر؟',
    splashTag:'كل خطوة بتبني مستقبلك', platformTag:'منصة تعليمية', chrome:'CHROME · اتجاه د17',
    progress:'التقدم', completed:'مكتمل', ofLessons:'من', sortNew:'الأحدث', sortPrice:'الأقل سعراً',
    sortRating:'الأعلى تقييماً', allDepts:'كل الأقسام', dept:'القسم', clear:'مسح',
    applied:'مطبّق', notesPh:'اكتب ملاحظة على الدرس...', saveNote:'حفظ الملاحظة',
    thanks:'شكراً لتقييمك', support24:'فريق الدعم متاح 9ص–9م', attachQ:'ارفع صورة أو ملف',
    orderNum:'رقم الطلب', ship:'الشحن خلال 3 أيام', assistant:'مساعد خطوة',
    assistantSoon:'مساعد خطوة بيتجهز — هيتفتح قريبًا', soonHint:'الشاشة دي هتتفتح في نسخة الباك اند',
    student1:'أحمد محمود', grade:'الثالث الثانوي — علمي علوم', memberSince:'عضو من سبتمبر 2026',
    viewCourse:'افتح الكورس', continueC:'كمّل', startC:'ابدأ', lockedNote:'اشترك عشان تفتح الشابتر ده'
  },
  en: {
    home:'Home', courses:'Courses', packages:'Packages', account:'Account', store:'Store',
    teachers:'Instructors', myCourses:'My courses', saved:'Saved', notifications:'Notifications',
    wallet:'Wallet', settings:'Settings', support:'Support', admin:'Admin', quiz:'Quiz',
    platform:'Platform', academy:'AL-KHOTWA ACADEMY',
    hi:'Welcome back', continueW:'Continue watching', resume:'Pick up where you left off',
    statsHours:'hours watched', statsLessons:'lessons done', statsPoints:'step points',
    viewAll:'View all', mostWanted:'Most wanted', newCourses:'New courses', browse:'Browse',
    search:'Search a course or instructor', filters:'Filters', sort:'Sort', all:'All',
    results:'results', lesson:'lessons', hours:'hours', rating:'rating', subscribe:'Subscribe',
    subscribed:'Subscribed', free:'Free', locked:'Locked', open:'Open', chapters:'Chapters',
    content:'Course content', about:'About', teacher:'Instructor', reviews:'Student reviews',
    price:'Price', buy:'Buy', details:'Details', save:'Save', saved2:'Saved',
    nextLesson:'Next lesson', attachments:'Attachments', notes:'Notes', rate:'Rate',
    markDone:'Mark complete', done:'Done', noMore:'No more lessons yet',
    q1:'Question', of:'of', next:'Next', prev:'Back', finish:'Finish quiz',
    result:'Result', review:'Review', correct:'Correct', wrong:'Wrong', retry:'Try again',
    backToCourse:'Back to course', yourAnswer:'Your answer', rightAnswer:'Correct answer',
    list:'List', grid:'Grid', coursesOf:'Courses by', students:'students', follow:'Follow',
    subscribePack:'Subscribe to package', packIncludes:'Included', offer:'Offer',
    cart:'Add to cart', outOfStock:'Coming soon', product:'Product', egp:'EGP',
    profile:'Profile', balance:'Wallet balance', topUp:'Top up', history:'Recent activity',
    appearance:'Appearance', dark:'Dark mode', accent:'Accent colour', language:'Language',
    notify:'Notifications', motion:'Reduce motion', aboutApp:'About', logout:'Log out',
    comingSoon:'Coming soon', sent:'Message sent', typeMsg:'Write your message', send:'Send',
    faq:'FAQ', callUs:'Call us', whatsapp:'WhatsApp', email:'Email',
    kpiStudents:'Active students', kpiRevenue:'Revenue this month', kpiCourses:'Live courses', kpiRate:'Completion',
    latestStudents:'Latest students', month:'Month', adminOnly:'Demo view', open2:'Open',
    empty:'Nothing here yet', markAll:'Mark all read', noNotif:'No new notifications',
    points:'points', toNext:'to a free course', total:'Total', discount:'off',
    role:'Pick your role', student:'Student', parent:'Parent', lecturer:'Instructor',
    login:'Log in', signup:'Create account', emailPh:'Email address', pass:'Password',
    name:'Full name', phone:'Phone number', enter:'Get started', haveAcc:'Have an account?', newAcc:'New here?',
    demoNote:'Demo sign-in — no real verification', forgot:'Forgot password?',
    splashTag:'Every step builds your future', platformTag:'Learning platform', chrome:'CHROME · direction d17',
    progress:'Progress', completed:'completed', ofLessons:'of', sortNew:'Newest', sortPrice:'Lowest price',
    sortRating:'Top rated', allDepts:'All departments', dept:'Department', clear:'Clear',
    applied:'Applied', notesPh:'Write a note on this lesson...', saveNote:'Save note',
    thanks:'Thanks for rating', support24:'Support team 9am–9pm', attachQ:'Attach a file or photo',
    orderNum:'Order', ship:'Ships in 3 days', assistant:'Khotwa Assistant',
    assistantSoon:'Khotwa Assistant is being built — coming soon', soonHint:'This screen arrives with the backend',
    student1:'Ahmed Mahmoud', grade:'Grade 12 — Science', memberSince:'Member since Sep 2026',
    viewCourse:'Open course', continueC:'Resume', startC:'Start', lockedNote:'Subscribe to unlock this chapter'
  }
};

/* ---------------- demo data ---------------- */
function L(t, te, d, st) { return { t: t, tEn: te, d: d, st: st || 'lk' }; }
function CH(n, t, te, les) { return { n: n, t: t, tEn: te, les: les }; }

window.D = {
  teachers: [
    { id:'t1', name:'د. منى السيد', nameEn:'Dr. Mona El-Sayed', subject:'تشريح ووظائف أعضاء', subjectEn:'Anatomy & Physiology', dept:'تمريض', deptEn:'Nursing', rating:4.9, students:2410, courses:2, verified:true, ini:'م س' },
    { id:'t2', name:'أ. محمود الشافعي', nameEn:'Mahmoud El-Shafei', subject:'فيزياء', subjectEn:'Physics', dept:'ثانوي', deptEn:'Secondary', rating:4.8, students:3180, courses:2, verified:true, ini:'م ش' },
    { id:'t3', name:'د. هالة عبد الرحمن', nameEn:'Dr. Hala Abdelrahman', subject:'كيمياء عضوية', subjectEn:'Organic chemistry', dept:'ثانوي', deptEn:'Secondary', rating:4.7, students:1540, courses:1, verified:true, ini:'ه ع' },
    { id:'t4', name:'م. كريم مصطفى', nameEn:'Karim Mostafa', subject:'برمجة وبايثون', subjectEn:'Programming & Python', dept:'برمجة', deptEn:'Programming', rating:4.9, students:980, courses:1, verified:true, ini:'ك م' },
    { id:'t5', name:'أ. سارة فتحي', nameEn:'Sara Fathy', subject:'لغة إنجليزية', subjectEn:'English', dept:'لغات', deptEn:'Languages', rating:4.6, students:1260, courses:1, verified:false, ini:'س ف' },
    { id:'t6', name:'أ. عمر الجندي', nameEn:'Omar El-Gendy', subject:'رياضيات', subjectEn:'Mathematics', dept:'ثانوي', deptEn:'Secondary', rating:4.8, students:2050, courses:1, verified:true, ini:'ع ج' }
  ],
  courses: [
    { id:'c1', t:'الفيزياء — الثالث الثانوي', tEn:'Physics — Grade 12', dept:'ثانوي', deptEn:'Secondary', tag:'علمي علوم', tagEn:'Science', ic:'atom', teacher:'t2', price:950, old:1200, lessons:42, hours:12.5, rating:4.8, reviews:312, progress:62, free:false,
      chapters:[
        CH(1,'الكهربية التيارية','Current electricity',[L('التيار الكهربي وقانون أوم','Electric current & Ohm law','24:10','done'),L('المقاومة والتوصيل على التوالي والتوازي','Resistors in series & parallel','31:45','done'),L('الدوائر الكهربية وحل المسائل','Circuits & problem solving','28:20','done')]),
        CH(2,'الكهربية الساكنة','Static electricity',[L('قانون كولوم','Coulomb law','22:05','done'),L('الجهد والمواسعات','Potential & capacitors','26:40','open'),L('مسائل متقدمة على المواسعات','Advanced capacitor problems','19:30','lk')]),
        CH(3,'المجال المغناطيسي','Magnetic field',[L('المجال المغناطيسي لسلك مستقيم','Field of a straight wire','27:15','lk'),L('ملف لولبي ودائري','Solenoid & coil','23:50','lk'),L('قوة لورنتز','Lorentz force','30:10','lk')]),
        CH(4,'الفيزياء الحديثة','Modern physics',[L('الظاهرة الكهروضوئية','Photoelectric effect','25:00','lk'),L('نموذج بور للذرة','Bohr model','21:35','lk'),L('مراجعة نهائية','Final revision','38:20','lk')])
      ] },
    { id:'c2', t:'تشريح ووظائف الأعضاء', tEn:'Anatomy & Physiology', dept:'تمريض', deptEn:'Nursing', tag:'تمريض', tagEn:'Nursing', ic:'heart', teacher:'t1', price:1200, old:0, lessons:48, hours:15, rating:4.9, reviews:208, progress:34, free:false,
      chapters:[
        CH(1,'الجهاز العضلي الهيكلي','Musculoskeletal system',[L('أنواع العظام وتركيبها','Bones: types & structure','26:15','done'),L('المفاصل والحركة','Joints & movement','24:30','done'),L('العضلات الهيكلية','Skeletal muscles','29:05','open')]),
        CH(2,'الجهاز الدوري','Circulatory system',[L('تشريح القلب وحجراته','Heart anatomy','32:40','lk'),L('الدورة الدموية الصغرى والكبرى','Pulmonary & systemic circulation','28:10','lk'),L('ضغط الدم ونبضاته','Blood pressure & pulse','21:20','lk')]),
        CH(3,'الجهاز التنفسي','Respiratory system',[L('تشريح المجرى التنفسي','Airway anatomy','25:50','lk'),L('التبادل الغازي','Gas exchange','23:15','lk')]),
        CH(4,'الجهاز العصبي','Nervous system',[L('الجهاز العصبي المركزي','Central nervous system','31:05','lk'),L('الأعصاب الطرفية','Peripheral nerves','26:30','lk')])
      ] },
    { id:'c3', t:'الكيمياء العضوية', tEn:'Organic Chemistry', dept:'ثانوي', deptEn:'Secondary', tag:'علمي علوم', tagEn:'Science', ic:'flask', teacher:'t3', price:780, old:900, lessons:36, hours:11, rating:4.7, reviews:174, progress:0, free:false,
      chapters:[
        CH(1,'الهيدروكربونات','Hydrocarbons',[L('الألكانات والألكينات','Alkanes & alkenes','27:10','open'),L('الألكاينات والخواص','Alkynes & properties','24:45','lk'),L('الأرينات والبنزين','Arenes & benzene','29:30','lk')]),
        CH(2,'الكحولات والإيثرات','Alcohols & ethers',[L('تحضير الكحولات','Preparing alcohols','22:20','lk'),L('تفاعلات الكحولات','Alcohol reactions','26:00','lk')]),
        CH(3,'الأحماض والاسترات','Acids & esters',[L('الأحماض الكربوكسيلية','Carboxylic acids','25:15','lk'),L('الاسترات والتصبن','Esters & saponification','23:40','lk')])
      ] },
    { id:'c4', t:'أساسيات البرمجة — بايثون', tEn:'Programming Basics — Python', dept:'برمجة', deptEn:'Programming', tag:'برمجة', tagEn:'Programming', ic:'code', teacher:'t4', price:650, old:0, lessons:30, hours:9, rating:4.9, reviews:96, progress:0, free:true,
      chapters:[
        CH(1,'البداية مع بايثون','Getting started',[L('تثبيت البيئة وأول برنامج','Setup & first program','18:40','open'),L('المتغيرات وأنواع البيانات','Variables & types','22:10','lk'),L('المدخلات والمخرجات','Input & output','16:25','lk')]),
        CH(2,'التحكم في المسار','Control flow',[L('الشروط if و else','if / else','21:00','lk'),L('الحلقات for و while','Loops','24:35','lk')]),
        CH(3,'الدوال والقوائم','Functions & lists',[L('تعريف الدوال','Defining functions','20:15','lk'),L('القوائم والقواميس','Lists & dicts','26:50','lk')])
      ] },
    { id:'c5', t:'الإنجليزية — قواعد وقطع', tEn:'English — Grammar & Passages', dept:'لغات', deptEn:'Languages', tag:'لغات', tagEn:'Languages', ic:'language', teacher:'t5', price:480, old:0, lessons:24, hours:7.5, rating:4.6, reviews:141, progress:0, free:false,
      chapters:[
        CH(1,'الأزمنة','Tenses',[L('المضارع البسيط والمستمر','Present simple & continuous','19:20','open'),L('الماضي التام','Past perfect','21:45','lk')]),
        CH(2,'القطع والفهم','Reading passages',[L('استراتيجية حل القطعة','Passage strategy','23:10','lk'),L('أسئلة الاستنتاج','Inference questions','20:05','lk')]),
        CH(3,'الكتابة','Writing',[L('الفقرة الجيدة','Writing a paragraph','18:30','lk')])
      ] },
    { id:'c6', t:'مراجعة الفيزياء — ليلة الامتحان', tEn:'Physics — Exam Night Revision', dept:'ثانوي', deptEn:'Secondary', tag:'مراجعة', tagEn:'Revision', ic:'chart', teacher:'t2', price:350, old:450, lessons:12, hours:4, rating:4.8, reviews:267, progress:0, free:false,
      chapters:[
        CH(1,'مراجعة سريعة','Quick revision',[L('أهم القوانين في ورقة','All formulas in one sheet','32:15','open'),L('أخطاء شائعة','Common mistakes','28:40','lk')]),
        CH(2,'حل امتحانات','Past papers',[L('امتحان ٢٠٢٥ كامل','2025 full exam','41:20','lk'),L('امتحان ٢٠٢٤ كامل','2024 full exam','38:50','lk')])
      ] }
  ],
  packages: [
    { id:'p1', t:'باقة الثالث الثانوي — علمي علوم', tEn:'Grade 12 — Science bundle', s:'5 كورسات + بنك أسئلة مطبوع', sEn:'5 courses + printed question bank', ic:'layers', price:2400, old:3150, tag:'باقة', tagEn:'Bundle',
      items:['الفيزياء كاملة (42 درس)','الكيمياء العضوية (36 درس)','الرياضيات البحتة','بنك أسئلة مطبوع','متابعة أسبوعية مع المحاضر'],
      itemsEn:['Full physics (42 lessons)','Organic chemistry (36 lessons)','Pure mathematics','Printed question bank','Weekly instructor follow-up'] },
    { id:'p2', t:'باقة التمريض الشاملة', tEn:'Complete nursing bundle', s:'3 كورسات تشريح ووظائف أعضاء', sEn:'3 anatomy & physiology courses', ic:'heart', price:1900, old:2400, tag:'باقة', tagEn:'Bundle',
      items:['تشريح ووظائف الأعضاء','مصطلحات طبية','تدريب على أسئلة العملي'],
      itemsEn:['Anatomy & physiology','Medical terminology','Practical question drills'] },
    { id:'p3', t:'باقة البرمجة من الصفر', tEn:'Programming from zero', s:'كورسين — بايثون ومشروع عملي', sEn:'2 courses — Python + a project', ic:'code', price:1100, old:1300, tag:'باقة', tagEn:'Bundle',
      items:['أساسيات بايثون','مشروع تطبيق صغير','مراجعة كود مع المهندس'],
      itemsEn:['Python basics','A small app project','Code review with the engineer'] }
  ],
  products: [
    { id:'s1', t:'ملخص الفيزياء المطبوع', tEn:'Printed physics summary', ic:'file', price:180 },
    { id:'s2', t:'بنك أسئلة التشريح', tEn:'Anatomy question bank', ic:'book', price:220 },
    { id:'s3', t:'مذكرة الكيمياء العضوية', tEn:'Organic chemistry booklet', ic:'book', price:160 },
    { id:'s4', t:'تيشيرت الخطوة', tEn:'Khotwa t-shirt', ic:'award', price:350 },
    { id:'s5', t:'كوب الخطوة الحراري', tEn:'Khotwa thermal mug', ic:'gift', price:150 },
    { id:'s6', t:'حافظة أقلام معدنية', tEn:'Metal pen case', ic:'cpu', price:90 }
  ],
  notifs: [
    { ic:'video', t:'الدرس الجديد نزل', tEn:'New lesson is live', s:'الفيزياء — الشابتر ٣: المجال المغناطيسي', sEn:'Physics — Chapter 3: Magnetic field', time:'من 20 دقيقة', timeEn:'20m ago', unread:true },
    { ic:'card', t:'تم تأكيد الدفع', tEn:'Payment confirmed', s:'اشتراك باقة التمريض — 1,900 ج.م', sEn:'Nursing bundle — EGP 1,900', time:'من 3 ساعات', timeEn:'3h ago', unread:true },
    { ic:'star', t:'المحاضر رد على تقييمك', tEn:'Instructor replied to your review', s:'د. منى السيد: شكراً يا أحمد، كمّل كده', sEn:'Dr. Mona: great work, keep going', time:'امبارح', timeEn:'Yesterday', unread:false }
  ],
  tx: [
    { t:'شحن المحفظة', tEn:'Wallet top-up', v:'+200 ج.م', time:'12 ديسمبر', timeEn:'Dec 12' },
    { t:'اشتراك كورس الفيزياء', tEn:'Physics subscription', v:'−950 ج.م', time:'8 ديسمبر', timeEn:'Dec 8' },
    { t:'نقاط الخطوة', tEn:'Step points reward', v:'+50 ج.م', time:'1 ديسمبر', timeEn:'Dec 1' }
  ],
  students: [
    { n:'أحمد محمود', nEn:'Ahmed Mahmoud', g:'فيزياء · تمريض', gEn:'Physics · Nursing', st:'نشط', stEn:'Active', k:'ok' },
    { n:'ملك إبراهيم', nEn:'Malak Ibrahim', g:'كيمياء عضوية', gEn:'Organic chemistry', st:'نشط', stEn:'Active', k:'ok' },
    { n:'يوسف عادل', nEn:'Youssef Adel', g:'برمجة', gEn:'Programming', st:'متأخر', stEn:'Behind', k:'warn' },
    { n:'نور حسن', nEn:'Nour Hassan', g:'إنجليزي', gEn:'English', st:'نشط', stEn:'Active', k:'ok' },
    { n:'كريم فؤاد', nEn:'Karim Fouad', g:'فيزياء', gEn:'Physics', st:'متأخر', stEn:'Behind', k:'warn' }
  ],
  quiz: {
    course:'c1', title:'كويز الشابتر ٢ — الكهربية الساكنة', titleEn:'Quiz — Chapter 2: Static electricity',
    qs:[
      { q:'شحنتان متساويتان تفصلهما مسافة r، فإذا زادت المسافة للضعف، قوة التجاذب بينهما:', qEn:'Two equal charges are distance r apart. If the distance doubles, the force becomes:',
        a:['تقل للنصف','تقل للربع','تزيد للضعف','متساوية'], aEn:['Halved','Quartered','Doubled','Unchanged'], ok:1 },
      { q:'وحدة قياس السعة الكهربية للمواسع هي:', qEn:'The unit of capacitance is:',
        a:['الفولت','الأمبير','الفاراد','الأوم'], aEn:['Volt','Ampere','Farad','Ohm'], ok:2 },
      { q:'مجال كهربي منتظم شدته ٤٠٠ فولت/متر، فرق الجهد بين نقطتين بينهما ٠٫٢ متر يساوي:', qEn:'A uniform field of 400 V/m. The potential difference over 0.2 m is:',
        a:['٤٠ فولت','٨٠ فولت','٢٠٠ فولت','٨٠٠ فولت'], aEn:['40 V','80 V','200 V','800 V'], ok:1 }
    ]
  }
};
