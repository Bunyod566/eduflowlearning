// EduFlow: Bosh sahifa (index.html)

// HOME PAGE VIEW

// ===== BOSH SAHIFA: QO'SHIMCHA BO'LIMLAR (uz / en / ru) =====
const homeExtra = {
    uz: {
        catTitle: "Kategoriyalar bo'yicha o'rganing", catDesc: "O'zingizga kerakli yo'nalishni tanlang",
        whyTitle: "Nega aynan EduFlow?",
        why: [["fa-laptop-code", "Interaktiv darslar", "Amaliy topshiriqlar va loyihalar bilan o'rganing"], ["fa-user-graduate", "Tajribali mentorlar", "Soha mutaxassislaridan bevosita yordam oling"], ["fa-certificate", "Sertifikat", "Kursni tugatib, tasdiqlovchi sertifikat oling"], ["fa-clock", "Istalgan vaqtda", "Telefon yoki kompyuterdan o'z tempingizda o'qing"]],
        mentorsTitle: "Mentorlarimiz", mentorsRole: "Kurs muallifi",
        revTitle: "Talabalar fikrlari",
        rev: [["Aziza K.", "Noldan boshlab 3 oyda birinchi loyihamni yaratdim. Darslar juda tushunarli!"], ["Jasur M.", "Mentorlar savollarimga tez javob berishdi. PRO obuna o'zini oqladi."], ["Madina S.", "IELTS kursi tufayli kerakli ballni oldim. Tavsiya qilaman!"]],
        faqTitle: "Ko'p beriladigan savollar",
        faq: [["Kurslarni qanday boshlayman?", "Ro'yxatdan o'ting, katalogdan kurs tanlang va darhol o'qishni boshlang."], ["PRO obuna nima beradi?", "Barcha kurslarga cheklovsiz kirish, sertifikat va mentor yordami."], ["To'lov qanday amalga oshiriladi?", "Karta orqali xavfsiz to'lov qilasiz. Obunani istalgan payt to'xtatish mumkin."]],
        ctaTitle: "Bugun o'qishni boshlang!", ctaDesc: "Minglab talabalar qatoriga qo'shiling va yangi kasb egallang.", ctaBtn: "Kurslarni ko'rish"
    },
    en: {
        catTitle: "Learn by category", catDesc: "Pick the direction you need",
        whyTitle: "Why EduFlow?",
        why: [["fa-laptop-code", "Interactive lessons", "Learn with hands-on tasks and projects"], ["fa-user-graduate", "Expert mentors", "Get direct help from industry professionals"], ["fa-certificate", "Certificate", "Finish a course and earn a certificate"], ["fa-clock", "Anytime, anywhere", "Study at your own pace on phone or computer"]],
        mentorsTitle: "Our mentors", mentorsRole: "Course author",
        revTitle: "Student reviews",
        rev: [["Aziza K.", "I built my first project in 3 months from zero. The lessons are very clear!"], ["Jasur M.", "Mentors answered my questions fast. The PRO plan paid off."], ["Madina S.", "I got the IELTS score I needed thanks to this course. Recommended!"]],
        faqTitle: "Frequently asked questions",
        faq: [["How do I start a course?", "Sign up, pick a course from the catalog and start learning right away."], ["What does PRO include?", "Unlimited access to all courses, certificates and mentor support."], ["How do I pay?", "Pay securely by card. You can cancel your subscription at any time."]],
        ctaTitle: "Start learning today!", ctaDesc: "Join thousands of students and gain a new profession.", ctaBtn: "Browse courses"
    },
    ru: {
        catTitle: "Учитесь по категориям", catDesc: "Выберите нужное направление",
        whyTitle: "Почему EduFlow?",
        why: [["fa-laptop-code", "Интерактивные уроки", "Учитесь на практических заданиях и проектах"], ["fa-user-graduate", "Опытные менторы", "Получайте помощь от профессионалов отрасли"], ["fa-certificate", "Сертификат", "Завершите курс и получите сертификат"], ["fa-clock", "В любое время", "Учитесь в своём темпе с телефона или компьютера"]],
        mentorsTitle: "Наши менторы", mentorsRole: "Автор курса",
        revTitle: "Отзывы студентов",
        rev: [["Азиза К.", "С нуля за 3 месяца сделала первый проект. Уроки очень понятные!"], ["Жасур М.", "Менторы быстро отвечали на вопросы. PRO-подписка окупилась."], ["Мадина С.", "Благодаря курсу IELTS получила нужный балл. Рекомендую!"]],
        faqTitle: "Частые вопросы",
        faq: [["Как начать курс?", "Зарегистрируйтесь, выберите курс в каталоге и сразу начинайте учиться."], ["Что даёт PRO?", "Безлимитный доступ ко всем курсам, сертификаты и поддержка менторов."], ["Как оплатить?", "Безопасная оплата картой. Подписку можно отменить в любой момент."]],
        ctaTitle: "Начните учиться сегодня!", ctaDesc: "Присоединяйтесь к тысячам студентов и освойте новую профессию.", ctaBtn: "Смотреть курсы"
    }
};
const categoryIcons = { "Dasturlash": "fa-code", "Dizayn": "fa-pen-nib", "Biznes": "fa-briefcase", "Chet tillari": "fa-language", "SMM & Marketing": "fa-bullhorn" };

function renderHomeExtra() {
    const h = homeExtra[currentLang] || homeExtra.uz;
    const card = "bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/60 shadow-sm";
    return `
                <section class="py-10">
                    <div class="mb-8"><h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">${h.catTitle}</h2><p class="text-gray-500 text-sm mt-1">${h.catDesc}</p></div>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                        ${categories.map(c => `
                            <button onclick="filterCategoryAndNavigate('${c}')" class="${card} p-5 text-center hover:-translate-y-1 hover:border-blue-500 transition">
                                <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl"><i class="fa-solid ${categoryIcons[c] || 'fa-book'}"></i></div>
                                <div class="font-semibold text-sm text-gray-900 dark:text-white">${c}</div>
                            </button>`).join('')}
                    </div>
                </section>

                <section class="py-10">
                    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">${h.whyTitle}</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        ${h.why.map(w => `
                            <div class="${card} p-6 text-center">
                                <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-2xl"><i class="fa-solid ${w[0]}"></i></div>
                                <h3 class="font-bold text-gray-900 dark:text-white mb-1">${w[1]}</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">${w[2]}</p>
                            </div>`).join('')}
                    </div>
                </section>

                <section class="py-10">
                    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">${h.mentorsTitle}</h2>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                        ${instructors.map(n => `
                            <div class="${card} p-5 text-center">
                                <img src="https://ui-avatars.com/api/?background=2563eb&color=fff&bold=true&size=96&name=${encodeURIComponent(n)}" alt="${escapeHtml(n)}" class="w-16 h-16 rounded-full mx-auto mb-3">
                                <div class="font-semibold text-sm text-gray-900 dark:text-white">${escapeHtml(n)}</div>
                                <div class="text-xs text-gray-500 mt-0.5">${h.mentorsRole}</div>
                            </div>`).join('')}
                    </div>
                </section>

                <section class="py-10">
                    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">${h.revTitle}</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        ${h.rev.map(r => `
                            <div class="${card} p-6">
                                <div class="text-amber-400 text-sm mb-3"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                                <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">“${r[1]}”</p>
                                <div class="font-bold text-sm text-gray-900 dark:text-white">${r[0]}</div>
                            </div>`).join('')}
                    </div>
                </section>

                ${renderCommentsSection()}

                <section class="py-10 max-w-3xl mx-auto">
                    <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">${h.faqTitle}</h2>
                    <div class="space-y-3">
                        ${h.faq.map(f => `
                            <details class="${card} p-4 group">
                                <summary class="cursor-pointer font-semibold text-gray-900 dark:text-white flex justify-between items-center list-none">${f[0]} <i class="fa-solid fa-chevron-down text-xs text-gray-400 group-open:rotate-180 transition"></i></summary>
                                <p class="text-sm text-gray-600 dark:text-gray-300 mt-3">${f[1]}</p>
                            </details>`).join('')}
                    </div>
                </section>

                <section class="my-10 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center px-6 py-12">
                    <h2 class="text-2xl md:text-4xl font-black mb-3">${h.ctaTitle}</h2>
                    <p class="text-blue-100 mb-6">${h.ctaDesc}</p>
                    <button onclick="navigateTo('catalog')" class="px-8 py-3 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:opacity-90 transition">${h.ctaBtn}</button>
                </section>
            `;
}

function renderHome(container) {
    const t = i18n[currentLang];
    container.innerHTML = `
                <!-- HERO SECTION -->
                <section id="hero" class="hero relative overflow-hidden rounded-[2rem] mt-6 px-6 sm:px-12 py-14 md:py-20 text-white">
                    <div class="blob w-80 h-80 bg-violet-600 -top-20 -left-10"></div>
                    <div class="blob w-72 h-72 bg-cyan-500 bottom-0 right-1/3" style="animation-delay:-6s"></div>
                    <div class="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div class="space-y-6">
                            <span class="rise inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold backdrop-blur" style="--d:.05s">
                                <span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span></span>
                                <span id="hero-live-count">${getUsers().filter(u => !u.deleted).length}</span> ${t.statStudents.toLowerCase()} &middot; ${t.heroBadge}
                            </span>
                            <h1 class="rise text-3xl md:text-5xl font-extrabold leading-[1.1]" style="--d:.15s">${t.heroTitle}</h1>
                            <div id="hero-rating" class="rise" style="--d:.22s">${renderSiteRatingHtml()}</div>
                            <p class="rise text-white/70 text-base md:text-lg max-w-lg" style="--d:.28s">${t.heroDesc}</p>
                            <div class="rise flex flex-wrap gap-4 pt-2" style="--d:.4s">
                                <button onclick="navigateTo('catalog')" class="px-6 py-3.5 bg-blue-600 text-white font-bold rounded-2xl flex items-center gap-2">
                                    <i class="fa-solid fa-compass"></i> ${t.btnExplore}
                                </button>
                                <button onclick="navigateTo('pricing')" class="px-6 py-3.5 bg-gradient-to-r from-amber-400 to-yellow-300 hover:brightness-110 text-gray-950 font-bold rounded-2xl shadow-lg flex items-center gap-2">
                                    <i class="fa-solid fa-crown"></i> ${t.btnProHero}
                                </button>
                            </div>
                        </div>
                        <div class="relative h-[430px] hidden md:block">
                            ${coursesList.slice(0, 3).map((c, i) => {
        const pos = ['top-0 left-0', 'top-32 right-0', 'bottom-0 left-10'][i];
        const z = [14, 28, 42][i], r = ['-6deg', '5deg', '-2deg'][i];
        return `<div class="rise absolute ${pos} w-64" style="--d:${0.35 + i * 0.12}s">
                                    <button onclick="navigateTo('details', ${c.id})" class="float-card block w-full text-left rounded-2xl p-2.5 bg-white/10 border border-white/20 backdrop-blur-md shadow-2xl hover:bg-white/20" style="--z:${z};--r:${r}">
                                        <img src="${c.image}" alt="" class="w-full h-28 object-cover rounded-xl mb-2.5">
                                        <div class="text-[10px] font-bold text-cyan-300 mb-1">${escapeHtml(c.category)}</div>
                                        <div class="text-sm font-bold leading-snug line-clamp-2 mb-2">${escapeHtml(c.title)}</div>
                                        <div class="flex justify-between text-xs text-white/80"><span><i class="fa-solid fa-star text-amber-400"></i> ${c.rating}</span><span class="font-bold">${c.price.toLocaleString()} UZS</span></div>
                                    </button>
                                </div>`;
    }).join('')}
                        </div>
                    </div>
                </section>

                <!-- CATEGORY TICKER -->
                <div class="marquee mt-6">
                    <div class="marquee-track">
                        ${[...categories, ...categories, ...categories, ...categories].map(c => `
                            <button onclick="filterCategoryAndNavigate('${c}')" class="shrink-0 px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-semibold flex items-center gap-2 hover:border-violet-500">
                                <i class="fa-solid ${categoryIcons[c] || 'fa-book'} text-violet-500"></i> ${c}
                            </button>`).join('')}
                    </div>
                </div>

                <!-- STATS BAR -->
                <section class="grid grid-cols-2 md:grid-cols-4 my-10 text-center rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm divide-x divide-y md:divide-y-0 divide-gray-100 dark:divide-gray-700">
                    ${[[100, '+', t.statCourses], [25000, '+', t.statStudents], [50, '+', t.statMentors], [98, '%', t.statSuccess]].map(x => `
                        <div class="py-8 px-4">
                            <div class="font-display text-3xl md:text-4xl font-extrabold grad-text" data-count="${x[0]}" data-suffix="${x[1]}">0${x[1]}</div>
                            <div class="text-xs font-semibold text-gray-500 mt-2">${x[2]}</div>
                        </div>`).join('')}
                </section>

                <!-- POPULAR COURSES SECTION -->
                <section class="py-10">
                    <div class="flex justify-between items-end mb-8">
                        <div>
                            <h2 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">${t.popularCourses}</h2>
                            <p class="text-gray-500 text-sm mt-1">${t.popularDesc}</p>
                        </div>
                        <button onclick="navigateTo('catalog')" class="text-blue-600 dark:text-blue-400 font-semibold hover:underline text-sm">${t.seeAll}</button>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${coursesList.slice(0, 6).map(c => renderCourseCard(c)).join('')}
                    </div>
                </section>
                ${renderHomeExtra()}
            `;
    initHeroFX();
    animateCounters();
}
