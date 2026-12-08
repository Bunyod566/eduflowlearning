// EduFlow: Kurs sahifasi (course.html)

// COURSE DETAILS VIEW
// ===== KURS VIDEOSI (AI video havolasi) =====
function parseCourseVideo(url) {
    if (!url) return null;
    let u;
    try { u = new URL(String(url).trim()); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    const h = u.hostname.replace(/^www\./, '');
    let id = null;
    if (h === 'youtu.be') id = u.pathname.slice(1);
    else if (h.endsWith('youtube.com')) {
        if (u.pathname === '/watch') id = u.searchParams.get('v');
        else { const m = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]+)/); if (m) id = m[2]; }
    }
    if (id && /^[\w-]{6,15}$/.test(id)) return { type: 'youtube', src: 'https://www.youtube.com/embed/' + id };
    if (/\.(mp4|webm|ogg|mov)$/i.test(u.pathname)) return { type: 'file', src: u.href };
    return { type: 'link', src: u.href };
}

// ----- Avtomatik video-taqdimot (video havolasi bo'lmagan kurslar uchun) -----
const categoryTheme = {
    "Dasturlash": { grad: "from-blue-700 to-indigo-900", icon: "fa-code", points: ["Noldan boshlab kod yozishni o'rganasiz", "Real loyihalar ustida amaliyot qilasiz", "Portfolio uchun tayyor ishlar yaratasiz"] },
    "Dizayn": { grad: "from-pink-600 to-purple-800", icon: "fa-pen-nib", points: ["Zamonaviy dizayn vositalari bilan ishlaysiz", "Foydalanuvchi qulayligi (UX) asoslarini bilasiz", "Portfolio uchun loyihalar yaratasiz"] },
    "Biznes": { grad: "from-emerald-600 to-teal-900", icon: "fa-briefcase", points: ["Biznes g'oyangizni tekshirasiz", "Moliya va rejalashtirishni o'rganasiz", "Mijozlarni jalb qilish yo'llarini bilasiz"] },
    "Chet tillari": { grad: "from-amber-500 to-orange-800", icon: "fa-language", points: ["So'zlashuv va tinglab tushunishni mashq qilasiz", "Grammatika va lug'atni mustahkamlaysiz", "Real hayotiy suhbatlarga tayyorlanasiz"] },
    "SMM & Marketing": { grad: "from-fuchsia-600 to-rose-800", icon: "fa-bullhorn", points: ["Kontent reja va strategiya tuzasiz", "Reklama va auditoriya bilan ishlaysiz", "Natijalarni tahlil qilishni o'rganasiz"] }
};
const defaultTheme = { grad: "from-slate-700 to-gray-900", icon: "fa-graduation-cap", points: ["Yangi ko'nikmalarni egallaysiz", "Amaliy topshiriqlarni bajarasiz", "Mentor yordamiga ega bo'lasiz"] };
const CV_SCENE_MS = 4000;
let cvTimer = null, cvElapsed = 0, cvScene = 0, cvPlaying = false, cvCount = 5;

function buildCourseScenes(c) {
    const th = categoryTheme[c.category] || defaultTheme;
    const wrap = (inner) => inner;
    return [
        wrap(`<div class="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center text-4xl mb-4"><i class="fa-solid ${th.icon}"></i></div>
                      <div class="text-xs uppercase tracking-widest text-white/70 mb-2">${escapeHtml(c.category)}</div>
                      <h4 class="text-xl sm:text-3xl font-black leading-tight">${escapeHtml(c.title)}</h4>`),
        wrap(`<div class="text-sm uppercase tracking-widest text-white/70 mb-4">Siz nimalarni o'rganasiz</div>
                      <ul class="space-y-3 text-left text-sm sm:text-xl font-semibold">${th.points.map(t => `<li class="flex gap-3 items-start"><i class="fa-solid fa-circle-check mt-1 text-green-300"></i><span>${t}</span></li>`).join('')}</ul>`),
        wrap(`<div class="grid grid-cols-3 gap-4 sm:gap-8 text-center">
                        <div><div class="text-3xl sm:text-5xl font-black">${c.lessonsCount}</div><div class="text-xs text-white/70 mt-1">ta dars</div></div>
                        <div><div class="text-3xl sm:text-5xl font-black">${escapeHtml(c.rating)}</div><div class="text-xs text-white/70 mt-1">reyting</div></div>
                        <div><div class="text-3xl sm:text-5xl font-black">${c.reviewsCount}</div><div class="text-xs text-white/70 mt-1">sharh</div></div>
                      </div>`),
        wrap(`<img src="https://ui-avatars.com/api/?background=ffffff&color=1e3a8a&bold=true&size=96&name=${encodeURIComponent(c.instructor)}" class="w-20 h-20 rounded-full mb-3" alt="">
                      <div class="text-xs uppercase tracking-widest text-white/70">Kurs muallifi</div>
                      <div class="text-xl sm:text-3xl font-black mt-1">${escapeHtml(c.instructor)}</div>`),
        wrap(`<div class="text-sm uppercase tracking-widest text-white/70 mb-2">Hoziroq boshlang</div>
                      <div class="text-3xl sm:text-5xl font-black mb-3">${Number(c.price).toLocaleString()} UZS</div>
                      <div class="text-sm sm:text-lg text-white/90">EduFlow bilan yangi kasb egallang!</div>`)
    ];
}

function cvShowScene(i) {
    cvScene = i;
    document.querySelectorAll('#cv-player .cv-scene').forEach((el, idx) => {
        const on = idx === i;
        el.classList.toggle('opacity-100', on);
        el.classList.toggle('translate-y-0', on);
        el.classList.toggle('opacity-0', !on);
        el.classList.toggle('translate-y-4', !on);
    });
}

function cvUpdateUI() {
    const total = cvCount * CV_SCENE_MS;
    const icon = document.querySelector('#cv-toggle i');
    if (icon) icon.className = 'fa-solid ' + (cvPlaying ? 'fa-pause' : (cvElapsed >= total ? 'fa-rotate-right' : 'fa-play'));
    const bar = document.getElementById('cv-bar');
    if (bar) bar.style.width = (cvElapsed / total * 100) + '%';
    const fmt = ms => { const sec = Math.round(ms / 1000); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
    const tm = document.getElementById('cv-time');
    if (tm) tm.textContent = fmt(cvElapsed) + ' / ' + fmt(total);
}

function cvStop() { if (cvTimer) clearInterval(cvTimer); cvTimer = null; cvPlaying = false; }

function cvTick() {
    if (!document.getElementById('cv-player')) { cvStop(); return; }
    const total = cvCount * CV_SCENE_MS;
    cvElapsed = Math.min(cvElapsed + 100, total);
    const idx = Math.min(Math.floor(cvElapsed / CV_SCENE_MS), cvCount - 1);
    if (idx !== cvScene) cvShowScene(idx);
    if (cvElapsed >= total) cvStop();
    cvUpdateUI();
}

function toggleCourseVideo() {
    if (!document.getElementById('cv-player')) return;
    if (cvPlaying) { cvStop(); }
    else {
        if (cvElapsed >= cvCount * CV_SCENE_MS) { cvElapsed = 0; cvShowScene(0); }
        cvPlaying = true;
        cvTimer = setInterval(cvTick, 100);
    }
    cvUpdateUI();
}

function initCourseVideoPlayer() {
    cvStop();
    cvElapsed = 0;
    if (!document.getElementById('cv-player')) return;
    cvShowScene(0);
    cvUpdateUI();
}

function renderCourseVideo(course) {
    const v = parseCourseVideo(course.videoUrl);
    if (!v) return '';
    const box = 'aspect-video w-full rounded-3xl overflow-hidden shadow-lg bg-black';
    let body, badge = '';
    if (v && v.type === 'youtube') {
        body = `<div id="cv-box" class="${box}"><iframe src="${escapeHtml(v.src)}" class="w-full h-full" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture; fullscreen" title="Kurs videosi"></iframe></div>`;
    } else if (v && v.type === 'file') {
        body = `<div id="cv-box" class="${box}"><video src="${escapeHtml(v.src)}" class="w-full h-full" controls preload="metadata" playsinline></video></div>`;
    } else if (v) {
        body = `<div class="aspect-video w-full rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 flex flex-col items-center justify-center gap-4 text-white text-center p-6">
                            <i class="fa-solid fa-circle-play text-6xl"></i>
                            <a href="${escapeHtml(v.src)}" target="_blank" rel="noopener noreferrer" class="px-6 py-2.5 bg-white text-blue-700 font-bold rounded-xl hover:opacity-90 transition">Videoni ochish</a>
                        </div>`;
    } else {
        const th = categoryTheme[course.category] || defaultTheme;
        const scenes = buildCourseScenes(course);
        cvCount = scenes.length;
        badge = '<span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 text-[10px] font-bold rounded"><i class="fa-solid fa-wand-magic-sparkles"></i> Avto-taqdimot</span>';
        const hint = '';
        body = `<div id="cv-player" class="relative aspect-video w-full rounded-3xl overflow-hidden shadow-lg text-white select-none bg-gradient-to-br ${th.grad}">
                            ${scenes.map((sc, i) => `<div class="cv-scene absolute inset-0 flex flex-col items-center justify-center text-center px-6 sm:px-12 pb-10 transition-all duration-700 ${i === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}">${sc}</div>`).join('')}
                            <div class="absolute bottom-0 inset-x-0 px-3 py-2 bg-gradient-to-t from-black/60 to-transparent flex items-center gap-3">
                                <button id="cv-toggle" onclick="toggleCourseVideo()" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center text-sm transition" title="Ijro etish / to'xtatish"><i class="fa-solid fa-play"></i></button>
                                <div class="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden"><div id="cv-bar" class="h-full bg-white" style="width:0%"></div></div>
                                <span id="cv-time" class="text-xs tabular-nums">0:00</span>
                            </div>
                        </div>${hint}`;
    }
    return `<div>
                        <h3 class="text-xl font-bold mb-3 text-gray-900 dark:text-white flex items-center gap-2">Kurs videosi ${badge}${(v && v.type !== 'link') ? `<button onclick="toggleFS('cv-box')" class="ml-auto px-3 py-1.5 text-xs font-semibold rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"><i class="fa-solid fa-expand"></i> ${lpLab(["To'liq ekran", 'Fullscreen', 'Полный экран'])}</button>` : ''}</h3>
                        ${body}
                    </div>`;
}

function renderLessonSection(course) {
    const U = LP_UI[currentLang] || LP_UI.uz;
    return `<div>
                <style>#lp-stage:fullscreen,#lp-stage:-webkit-full-screen{border-radius:0;width:100%;height:100%;aspect-ratio:auto}#lp-fit{transform-origin:center center}@keyframes lpLn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}#lp-stage.lp-play .lp-ln{animation:lpLn .4s both}</style>
                <h3 class="text-xl font-bold mb-3 text-gray-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-film text-blue-500"></i> ${U.head}</h3>
                <div class="space-y-3">
                    <div>
                        <div id="lp-stage" class="relative aspect-video w-full rounded-3xl overflow-hidden shadow-lg text-white select-none bg-gradient-to-br from-blue-700 to-indigo-900">
                            <div id="lp-scene" class="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8 pt-3 pb-12 overflow-hidden"></div>
                            <div id="lp-ctl" class="absolute bottom-0 inset-x-0 px-3 py-2 bg-gradient-to-t from-black/60 to-transparent flex items-center gap-2">
                                <button onclick="lpStep(-1)" class="w-7 h-7 rounded-full bg-white/20 hover:bg-white/35 text-xs"><i class="fa-solid fa-backward-step"></i></button>
                                <button id="lp-toggle" onclick="lpToggle()" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/35 text-sm"><i class="fa-solid fa-play"></i></button>
                                <button onclick="lpStep(1)" class="w-7 h-7 rounded-full bg-white/20 hover:bg-white/35 text-xs"><i class="fa-solid fa-forward-step"></i></button>
                                <div class="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden"><div id="lp-bar" class="h-full bg-white" style="width:0%"></div></div>
                                <span id="lp-count" class="text-xs tabular-nums"></span>
                                <button id="lp-fs" onclick="toggleFS('lp-stage')" class="w-7 h-7 rounded-full bg-white/20 hover:bg-white/35 text-xs" title="${lpLab(["To'liq ekran", 'Fullscreen', 'Полный экран'])}"><i class="fa-solid fa-expand"></i></button>
                                <button id="lp-voice" onclick="lpVoice()" class="w-7 h-7 rounded-full bg-white/20 hover:bg-white/35 text-xs hidden" title="${U.voice}"><i class="fa-solid fa-volume-high"></i></button>
                            </div>
                        </div>
                    </div>
                    <div id="lp-list" class="grid sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1"></div>
                </div>
            </div>`;
}

let tcLastId = null;
function renderDetails(container, courseId) {
    if (courseId >= TC_MIN_ID) {
        if (tcLastId !== courseId) { tcLastId = courseId; tcSel = 0; }
        const tc = coursesList.find(c => c.id === courseId);
        if (tc) renderTeacherCourseDetails(container, tc); else renderTeacherCourseLoading(container);
        return;
    }
    const course = coursesList.find(c => c.id === courseId);
    if (!course) { renderNotFound(container, '/course/' + courseId); return; }
    const isInCart = cart.some(item => item.id === course.id);

    container.innerHTML = `
                <div class="py-8 max-w-5xl mx-auto space-y-8">
                    <button onclick="navigateTo('catalog')" class="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                        &larr; Katalogga qaytish
                    </button>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="md:col-span-2 space-y-6">
                            <img src="${course.image}" alt="${course.title}" class="w-full h-80 object-cover rounded-3xl shadow-lg">
                            <h1 class="text-3xl font-black text-gray-900 dark:text-white">${course.title}</h1>
                            <div class="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                                <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold rounded-lg">${course.category}</span>
                                <span><i class="fa-solid fa-star text-amber-500"></i> ${course.rating} (${course.reviewsCount} sharhlar)</span>
                                <span><i class="fa-solid fa-play-circle text-blue-500"></i> ${buildLessons(course).length} ta dars</span>
                            </div>
                            ${renderCourseVideo(course)}
                            ${renderLessonSection(course)}
                            <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
                                <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-white">Kurs Haqida</h3>
                                <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">${course.description}</p>
                            </div>
                        </div>

                        <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl h-fit space-y-6 sticky top-24">
                            <div class="text-3xl font-black text-blue-600 dark:text-blue-400">
                                ${course.price.toLocaleString()} UZS
                            </div>
                            <button onclick="addToCart(${course.id})" class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2">
                                <i class="fa-solid ${isInCart ? 'fa-check' : 'fa-cart-plus'}"></i>
                                <span>${isInCart ? 'Savatchada' : 'Savatchaga Qo\'shish'}</span>
                            </button>
                            <button onclick="navigateTo('pricing')" class="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-400 text-gray-950 font-bold rounded-xl shadow transition flex items-center justify-center gap-2">
                                <i class="fa-solid fa-crown"></i> PRO Bilan Bepul Ko'rish
                            </button>
                        </div>
                    </div>
                </div>
            `;
    initCourseVideoPlayer();
    lpInit(course);
}
