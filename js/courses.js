// EduFlow: Kurslar ro'yxati va kurs rasmlari

// ===== KURS RASMLARI: har bir mavzu uchun alohida illyustratsiya (SVG) =====
const _r = (x, y, w, h, f, rx = 6, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" opacity="${o}"/>`;
const _c = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const _t = (x, y, s, f, txt) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="${s}" font-weight="700" fill="${f}" text-anchor="middle">${txt}</text>`;
const _p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const _l = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const _svg = (c1, c2, inner) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="220" fill="url(#g)"/>${_c(365, 25, 90, '#fff', .08)}${_c(25, 205, 70, '#fff', .08)}${inner}</svg>`);

const topicImages = {
    fullstack: _svg('#4f46e5', '#0ea5e9',
        _r(55, 48, 180, 124, '#0f172a', 12) + _c(71, 64, 4, '#f87171') + _c(85, 64, 4, '#fbbf24') + _c(99, 64, 4, '#34d399') +
        _r(71, 82, 70, 7, '#38bdf8', 3) + _r(85, 98, 105, 7, '#a78bfa', 3) + _r(85, 114, 60, 7, '#fbbf24', 3) + _r(71, 130, 95, 7, '#34d399', 3) + _r(85, 146, 52, 7, '#f472b6', 3) +
        ['0', '60', '120'].map(a => `<ellipse cx="305" cy="110" rx="52" ry="19" fill="none" stroke="#fff" stroke-width="4" transform="rotate(${a} 305 110)"/>`).join('') + _c(305, 110, 9, '#fff')),
    uiux: _svg('#ec4899', '#8b5cf6',
        _r(65, 45, 185, 128, '#fff', 12, .95) + _r(65, 45, 185, 22, '#e9d5ff', 12) + _r(80, 78, 95, 52, '#c4b5fd', 8) + _r(185, 78, 52, 23, '#fbcfe8', 6) + _r(185, 107, 52, 23, '#fbcfe8', 6) +
        _r(80, 140, 157, 10, '#ddd6fe', 5) + _r(80, 157, 100, 10, '#ddd6fe', 5) +
        _c(295, 78, 17, '#fde047') + _c(333, 78, 17, '#34d399') + _c(295, 118, 17, '#60a5fa') + _c(333, 118, 17, '#fff') + _p('M262 148 L305 165 L287 173 L279 192 Z', '#fff')),
    smm: _svg('#f97316', '#db2777',
        _r(150, 28, 100, 164, '#fff', 16, .96) + _r(160, 46, 80, 72, '#fecdd3', 8) + _p('M200 106 C170 86 175 62 192 66 C198 68 200 74 200 74 C200 74 202 68 208 66 C225 62 230 86 200 106Z', '#e11d48') +
        _r(160, 128, 80, 8, '#e5e7eb', 4) + _r(160, 144, 55, 8, '#e5e7eb', 4) +
        _r(258, 48, 100, 32, '#fff', 16) + _c(276, 64, 9, '#e11d48') + _r(292, 59, 54, 10, '#fecdd3', 5) +
        _r(48, 84, 100, 32, '#fff', 16) + _c(66, 100, 9, '#3b82f6') + _r(82, 95, 54, 10, '#bfdbfe', 5) +
        _r(262, 124, 90, 32, '#fff', 16) + _c(280, 140, 9, '#16a34a') + _r(296, 135, 46, 10, '#bbf7d0', 5)),
    english: _svg('#2563eb', '#06b6d4',
        _r(50, 48, 160, 62, '#fff', 18) + _p('M78 110 L66 132 L106 110Z', '#fff') + _t(130, 91, 30, '#2563eb', 'Hello!') +
        _r(175, 102, 185, 66, '#fde047', 18) + _p('M325 168 L342 188 L300 168Z', '#fde047') + _t(267, 146, 28, '#1e3a8a', 'IELTS 7.5')),
    business: _svg('#059669', '#0d9488',
        _r(55, 128, 30, 44, '#fff', 5, .9) + _r(97, 108, 30, 64, '#fff', 5, .9) + _r(139, 86, 30, 86, '#fff', 5, .9) + _r(181, 62, 30, 110, '#fde047', 5) +
        _l('M55 112 L108 88 L150 70 L212 44', '#fff') + _p('M212 44 L194 46 L208 60Z', '#fff') +
        _p('M305 36 C332 68 332 118 305 150 C278 118 278 68 305 36Z', '#fff') + _c(305, 84, 11, '#0ea5e9') +
        _p('M286 124 L264 156 L290 146Z', '#fde047') + _p('M324 124 L346 156 L320 146Z', '#fde047') + _p('M296 152 Q305 188 314 152Z', '#fb923c')),
    mobile: _svg('#0284c7', '#1e3a8a',
        _r(80, 32, 94, 158, '#fff', 14, .96) + _r(90, 50, 74, 32, '#38bdf8', 6) + _r(90, 90, 34, 34, '#a5f3fc', 6) + _r(130, 90, 34, 34, '#bae6fd', 6) + _r(90, 132, 74, 10, '#e2e8f0', 5) + _r(90, 150, 52, 10, '#e2e8f0', 5) +
        _r(196, 52, 94, 158, '#0f172a', 14) + _r(206, 70, 74, 42, '#22d3ee', 6) + _r(206, 120, 74, 10, '#334155', 5) + _r(206, 138, 52, 10, '#334155', 5) + _c(243, 180, 10, '#38bdf8') +
        _p('M318 44 L352 44 L310 86 L293 69Z', '#7dd3fc') + _p('M318 100 L352 100 L335 117 L318 134 L301 117Z', '#bae6fd')),
    graphic: _svg('#f43f5e', '#7c3aed',
        _r(60, 45, 155, 128, '#fff', 10, .96) + _c(104, 92, 25, '#f43f5e') + _p('M146 128 L178 76 L206 128Z', '#fbbf24') + _r(88, 134, 52, 28, '#7c3aed', 6) +
        _l('M236 158 C252 72 305 72 338 134', '#fff') + _r(231, 153, 10, 10, '#fff', 2) + _r(333, 129, 10, 10, '#fff', 2) + _l('M236 158 L252 100 M338 134 L318 96', '#fff', 2) +
        _c(250, 58, 11, '#fde047') + _c(280, 58, 11, '#34d399') + _c(310, 58, 11, '#60a5fa') + _c(340, 58, 11, '#fff')),
    spanish: _svg('#dc2626', '#f59e0b',
        _r(45, 72, 110, 76, '#c8102e', 10) + _r(45, 90, 110, 40, '#fde047', 0) +
        _r(180, 50, 160, 62, '#fff', 18) + _p('M208 112 L198 134 L236 112Z', '#fff') + _t(260, 92, 32, '#b91c1c', '\u00a1Hola!') +
        _r(165, 124, 190, 46, '#1f2937', 14, .92) + _t(260, 156, 22, '#fde047', 'Buenos d\u00edas')),
    finance: _svg('#1d4ed8', '#0f172a',
        _r(55, 45, 185, 128, '#fff', 12, .96) + _r(72, 150, 152, 2, '#e2e8f0', 1) + _r(72, 110, 152, 2, '#e2e8f0', 1) + _r(72, 70, 152, 2, '#e2e8f0', 1) +
        _l('M76 140 L112 114 L148 124 L188 86 L224 68', '#2563eb') + _c(188, 86, 6, '#2563eb') + _c(224, 68, 6, '#16a34a') +
        [0, 1, 2, 3].map(i => `<ellipse cx="305" cy="${166 - i * 15}" rx="38" ry="12" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>`).join('') + _t(305, 114, 20, '#92400e', '$')),
    data: (() => {
        const L = [[250, 70], [250, 110], [250, 150]], M = [[298, 90], [298, 130]], R = [[346, 110]];
        let net = '';
        L.forEach(a => M.forEach(b => net += _l(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, '#fff', 1.5)));
        M.forEach(a => R.forEach(b => net += _l(`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, '#fff', 1.5)));
        [...L, ...M, ...R].forEach(n => net += _c(n[0], n[1], 9, '#fde047') + _c(n[0], n[1], 4, '#0e7490'));
        const pts = [[85, 140], [105, 124], [122, 146], [140, 106], [160, 112], [178, 82], [198, 70], [168, 128]].map(q => _c(q[0], q[1], 5, '#fff')).join('');
        return _svg('#0891b2', '#4338ca', _r(60, 48, 3, 118, '#fff', 1, .8) + _r(60, 163, 160, 3, '#fff', 1, .8) + pts + _l('M72 152 L214 62', '#fde047', 3) + net);
    })()
};

Object.assign(topicImages, {
    html: _svg('#f97316', '#be123c', _r(70, 38, 260, 144, '#fff', 14, .96) + _r(70, 38, 260, 26, '#fed7aa', 14) + _r(70, 52, 260, 12, '#fed7aa', 0) + _c(88, 51, 5, '#ef4444') + _c(104, 51, 5, '#f59e0b') + _c(120, 51, 5, '#22c55e') +
        _t(200, 132, 56, '#ea580c', '&lt;/&gt;') + _t(200, 166, 18, '#9a3412', 'HTML')),
    css: _svg('#2563eb', '#7c3aed', _r(70, 38, 260, 144, '#fff', 14, .96) + _r(70, 38, 260, 26, '#dbeafe', 14) + _r(70, 52, 260, 12, '#dbeafe', 0) + _c(88, 51, 5, '#ef4444') + _c(104, 51, 5, '#f59e0b') + _c(120, 51, 5, '#22c55e') +
        _r(92, 80, 64, 42, '#93c5fd', 8) + _r(166, 80, 64, 42, '#c4b5fd', 8) + _r(240, 80, 68, 42, '#f9a8d4', 8) + _r(92, 132, 138, 34, '#a5b4fc', 8) + _r(240, 132, 68, 34, '#67e8f9', 8)),
    javascript: _svg('#facc15', '#f97316', _r(60, 60, 70, 9, '#fff', 4, .85) + _r(60, 80, 50, 9, '#fff', 4, .7) + _r(60, 100, 62, 9, '#fff', 4, .85) + _r(60, 120, 40, 9, '#fff', 4, .7) +
        _r(150, 40, 140, 140, '#1f2937', 16) + _t(220, 150, 60, '#facc15', 'JS') + _r(305, 70, 48, 9, '#fff', 4, .85) + _r(305, 90, 36, 9, '#fff', 4, .7) + _r(305, 110, 44, 9, '#fff', 4, .85)),
});
const _imgRules = [[/\bhtml\b/i, 'html'], [/\bcss\b/i, 'css'], [/javascript/i, 'javascript'], [/data science|machine learning/i, 'data'], [/full-?stack|python|react|web/i, 'fullstack'], [/ui\/ux|figma/i, 'uiux'], [/smm|marketing/i, 'smm'], [/ingliz|ielts|english/i, 'english'],
[/biznes|startap/i, 'business'], [/mobile|flutter/i, 'mobile'], [/grafik|photoshop|illustrator/i, 'graphic'], [/ispan|spanish/i, 'spanish'],
[/finans|buxgalter/i, 'finance']];
const _catImg = { "Dasturlash": 'fullstack', "Dizayn": 'uiux', "Biznes": 'business', "Chet tillari": 'english', "SMM & Marketing": 'smm' };

function courseImageFor(course) {
    const title = String(course.title || '');
    const hit = _imgRules.find(r => r[0].test(title));
    return topicImages[hit ? hit[1] : (_catImg[course.category] || 'business')];
}

// MOCK COURSES DATABASE
const categories = ["Dasturlash", "Dizayn", "Biznes", "Chet tillari", "SMM & Marketing"];
const instructors = ["Anvar Narzullayev", "Sardor Ahmedov", "Dilshodbek Ismoilov", "Malika Rayimova", "Bobur Mirzayev"];

// KURS TAVSIFLARI: har bir yo'nalish uchun o'z matni (darslardagi haqiqiy mavzularga mos)
const COURSE_DESC = {
    programming: "Python va React yordamida veb-ilovaning ham server (backend), ham ko'rinadigan (frontend) qismini yaratishga yo'naltirilgan kurs. Darslar dasturlash asoslaridan boshlanadi: o'zgaruvchilar va ma'lumot turlari, if / else shartlari, sikllar va funksiyalar. Dasturlashda tajribangiz bo'lmasa ham boshlashingiz mumkin.",
    uiux: "Foydalanuvchi tajribasi (UX) va interfeys dizayni asoslari hamda Figma dasturida amaliy ishlash kursi. Darslarda UX nima ekanligi, Figma muhiti, rang va shriftni to'g'ri tanlash va interfeys prototipini yaratish ko'riladi.",
    smm: "Ijtimoiy tarmoqlarda biznesni targ'ib qilishning zamonaviy usullari kursi: maqsadli auditoriyani aniqlash, kontent reja tuzish, reklama yuritish va natijalarni tahlil qilish. SMM mutaxassisi bo'lmoqchi yoki o'z biznesini tarmoqlarda rivojlantirmoqchi bo'lganlarga mos.",
    english: "Ingliz tilini Beginner darajasidan boshlab o'rganish kursi; IELTS tayyorgarligi uchun zarur lug'at va grammatika poydevorini yaratadi. Darslarda mavzuli so'zlar (salomlashish, oila, ovqat, sayohat, ish, vaqt, uy, sifatlar) talaffuzi bilan, grammatika esa (to be, Present Simple, artikllar, ko'plik, Past Simple, Present Continuous, will, qiyoslash darajasi) misol va mashqlar bilan o'rgatiladi.",
    business: "Biznes va startap asoslari kursi: g'oyani real muammoga bog'lash va mijozlardan so'rab tekshirish, biznes modelni (kimga, nima va qanday sotish, daromad va xarajatlar) tuzish, marketing va birinchi qadamlar. O'z ishini boshlamoqchi bo'lganlar uchun.",
    mobile: "Dart tilida Flutter yordamida mobil ilovalar yaratish kursi. Darslarda widgetlar, Stateless va Stateful widgetlar, ekranlar orasida navigatsiya hamda API bilan ishlash ko'riladi.",
    graphic: "Grafik dizayn asoslari va Photoshop hamda Illustrator dasturlarida ishlash kursi: kompozitsiya qoidalari, Photoshop qatlamlari va maskalar, Illustrator'da vektor grafika va tayyor ishni to'g'ri formatda eksport qilish.",
    spanish: "Ispan tilini noldan o'rganib, so'zlashuv ko'nikmasini shakllantirish kursi. Salomlashish, ovqat va sayohat mavzularidagi so'zlar hamda artikllar (el / la) va ser fe'li kabi dastlabki grammatika qoidalari misollar va mashqlar bilan o'rgatiladi.",
    finance: "Moliya va buxgalteriya asoslari kursi: pul oqimini yuritish, aktiv, majburiyat va kapital, debet va kredit, byudjet tuzish (50/30/20 qoidasi) hamda soliqlar bilan tanishuv.",
    data: "Python'da ma'lumotlarni tahlil qilish va machine learning'ga kirish kursi: pandas bilan jadvallar va ma'lumotni tozalash, matplotlib bilan vizualizatsiya, machine learning asoslari va birinchi modelni yaratish.",
};
const OLD_GENERIC_DESC = "Ushbu interaktiv kurs orqali siz noldan boshlab professional ko'nikmalarni egallaysiz va amaliy loyihalar ustida ishlaysiz.";
Object.assign(COURSE_DESC, {
    html: "Veb-sahifalar qanday tuzilishini noldan o'rganish kursi: HTML teglari, sarlavha va matn, ro'yxatlar, havola va rasmlar, jadvallar, formalar hamda semantik teglar. Kurs oxirida o'zingizning birinchi veb-sahifangizni yaratasiz.",
    css: "Veb-sahifalarni chiroyli va zamonaviy qilib bezash kursi: selektorlar, ranglar va shriftlar, box model (padding, margin, border), Flexbox va Grid bilan joylashtirish. HTML asoslarini bilganlar uchun keyingi qadam.",
    javascript: "JavaScript dasturlash tilini noldan o'rganish kursi: o'zgaruvchilar, shartlar, sikllar, funksiyalar va massivlar. Har bir mavzu brauzerda kod yozib, natijani darhol ko'rish orqali mustahkamlanadi.",
});
// Kurs mavzusi (rasm, tavsif va video-darslar uchun)
function lessonTopic(c) {
    const t = String(c.title || '');
    if (/ingliz|english/i.test(t)) return 'english';
    if (/ispan|spanish/i.test(t)) return 'spanish';
    if (/\bhtml\b/i.test(t)) return 'html';
    if (/\bcss\b/i.test(t)) return 'css';
    if (/javascript/i.test(t)) return 'javascript';
    if (/data science|machine/i.test(t)) return 'data';
    if (/flutter|mobile/i.test(t)) return 'mobile';
    if (/full-?stack|python|react|web/i.test(t)) return 'programming';
    if (/ui\/ux|figma/i.test(t)) return 'uiux';
    if (/grafik|photoshop|illustrator/i.test(t)) return 'graphic';
    if (/smm|marketing/i.test(t)) return 'smm';
    if (/finans|buxgalter/i.test(t)) return 'finance';
    return 'business';
}
function courseDescriptionFor(c) { return COURSE_DESC[lessonTopic(c)] || COURSE_DESC.business; }

function generateCourses() {
    const savedCourses = localStorage.getItem('eduflow_courses');
    if (savedCourses) return JSON.parse(savedCourses);

    let courses = [];
    let courseTitles = [
        "Full-stack Web Dasturlash (Python & React)",
        "UI/UX Dizayn va Figma asoslari",
        "SMM va Zamonaviy Marketing",
        "Ingliz tili: Beginner'dan IELTS 7.5'gacha",
        "Biznes va Startap asoslari",
        "Mobile App Development: Flutter",
        "Grafik Dizayn: Photoshop va Illustrator",
        "Ispan tili: Noldan so'zlashuv",
        "Finans va Buxgalteriya asoslari",
        "Data Science va Machine Learning Python'da"
    ];

    for (let i = 1; i <= 100; i++) {
        let baseTitle = courseTitles[(i - 1) % courseTitles.length];
        let cat = categories[(i - 1) % categories.length];
        let inst = instructors[(i - 1) % instructors.length];
        courses.push({
            id: i,
            title: `${baseTitle} #${i}`,
            category: cat,
            instructor: inst,
            price: 100000 + (i * 5000),
            rating: (4.5 + (i % 5) * 0.1).toFixed(1),
            reviewsCount: 12 + i * 3,
            lessonsCount: 15 + (i % 20),
            image: courseImageFor({ title: baseTitle, category: cat }),
            description: courseDescriptionFor({ title: baseTitle }),
            liked: false,
            inCart: false
        });
    }
    localStorage.setItem('eduflow_courses', JSON.stringify(courses));
    return courses;
}

let coursesList = generateCourses();
// Eski (tasodifiy picsum) rasmlarni mavzuga mos rasmlarga almashtirish
(function fixCourseImages() {
    let changed = false;
    coursesList.forEach(c => {
        if (!c.image || /picsum\.photos/.test(c.image)) { c.image = courseImageFor(c); changed = true; }
    });
    if (changed) saveCoursesToStorage();
})();

// Eski umumiy tavsifni (hamma kursda bir xil) kursga mos tavsifga almashtirish.
// Admin qo'lda yozgan tavsiflarga tegilmaydi.
(function fixCourseDescriptions() {
    let changed = false;
    coursesList.forEach(c => {
        if (!c.description || c.description === OLD_GENERIC_DESC) { c.description = courseDescriptionFor(c); changed = true; }
    });
    if (changed) saveCoursesToStorage();
})();

// Yangi kurslar: HTML, CSS, JavaScript (ro'yxat boshida ko'rinadi)
const WEB_COURSES = [
    { id: 101, base: "HTML asoslari: birinchi veb-sahifa", inst: "Sardor Ahmedov", price: 180000, rating: '4.9', reviews: 64, lessons: 24 },
    { id: 102, base: "CSS: zamonaviy dizayn, Flexbox va Grid", inst: "Malika Rayimova", price: 220000, rating: '4.8', reviews: 51, lessons: 28 },
    { id: 103, base: "JavaScript: noldan dasturlash", inst: "Anvar Narzullayev", price: 250000, rating: '4.9', reviews: 87, lessons: 32 },
];
(function addWebCourses() {
    let changed = false;
    WEB_COURSES.slice().reverse().forEach(w => {
        if (coursesList.some(c => c.id === w.id)) return;
        coursesList.unshift({
            id: w.id, title: `${w.base} #${w.id}`, category: 'Dasturlash', instructor: w.inst, price: w.price, rating: w.rating,
            reviewsCount: w.reviews, lessonsCount: w.lessons, image: courseImageFor({ title: w.base, category: 'Dasturlash' }),
            description: courseDescriptionFor({ title: w.base }), liked: false, inCart: false
        });
        changed = true;
    });
    if (changed) saveCoursesToStorage();
})();

function saveCoursesToStorage() {
    localStorage.setItem('eduflow_courses', JSON.stringify(coursesList.filter(c => !c.teacher)));
}
