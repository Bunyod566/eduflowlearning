// EduFlow: Ishga tushirish, til, sarlavha, sahifani chizish va bo'limlararo o'tish

// ===== VIZUAL EFFEKTLAR =====
function initHeroFX() {
    const hero = document.getElementById('hero');
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        hero.style.setProperty('--sx', x + 'px');
        hero.style.setProperty('--sy', y + 'px');
        hero.style.setProperty('--mx', ((x / r.width - 0.5) * 2).toFixed(3));
        hero.style.setProperty('--my', ((y / r.height - 0.5) * 2).toFixed(3));
    });
    hero.addEventListener('mouseleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
}

function animateCounters() {
    const run = el => {
        const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
        const step = t => {
            const p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * e).toLocaleString('en-US') + suf;
            if (p < 1 && document.body.contains(el)) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.4 });
    document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

window.addEventListener('scroll', () => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + '%';
}, { passive: true });

// INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-icon').className = 'fa-solid fa-sun text-yellow-400';
    }
    document.getElementById('lang-select').value = currentLang;
    enforceProExpiry();
    setInterval(enforceProExpiry, 30000);
    updateStaticText();
    updateHeaderAuthUI();
    updateCartAndBookmarkCounts();
    applyRoute();
    if (PAGE_VIEW !== 'payment') checkPendingOrders();
});

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-icon').className = 'fa-solid fa-sun text-yellow-400';
        localStorage.setItem('eduflow_theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        document.getElementById('theme-icon').className = 'fa-solid fa-moon text-gray-600';
        localStorage.setItem('eduflow_theme', 'light');
    }
}

// LANGUAGE CHANGE FUNCTION
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('eduflow_lang', lang);
    updateStaticText();
    updateHeaderAuthUI();
    navigateTo(currentView, selectedCourseId);
}

function toggleMobileNav(force) {
    const n = document.getElementById('mobile-nav'), b = document.getElementById('mnav-btn');
    if (!n) return;
    const open = typeof force === 'boolean' ? force : n.classList.contains('hidden');
    n.classList.toggle('hidden', !open);
    if (b) { b.setAttribute('aria-expanded', open); b.querySelector('i').className = 'fa-solid ' + (open ? 'fa-xmark' : 'fa-bars') + ' text-gray-700 dark:text-gray-200'; }
}
function closeMobileNav() { toggleMobileNav(false); }
window.addEventListener('hashchange', closeMobileNav);

function updateStaticText() {
    const t = i18n[currentLang];
    document.getElementById('nav-catalog').innerText = t.navCatalog;
    document.getElementById('nav-pricing-text').innerText = t.navPricing;
    document.getElementById('nav-tasks').innerText = t.navTasks;
    document.getElementById('nav-contact').innerText = t.navContact;
    [['m-nav-catalog', t.navCatalog], ['m-nav-pricing', t.navPricing], ['m-nav-tasks', t.navTasks], ['m-nav-contact', t.navContact]].forEach(([id, v]) => { const e = document.getElementById(id); if (e) e.innerText = v; });
    const ml = document.getElementById('m-lang-select'); if (ml) ml.value = currentLang;

    document.getElementById('footer-desc').innerText = t.footerDesc;
    document.getElementById('footer-nav-title').innerText = t.footerNav;
    document.getElementById('footer-catalog').innerText = t.navCatalog;
    document.getElementById('footer-pricing').innerText = t.navPricing;
    document.getElementById('footer-tasks').innerText = t.navTasks;
    document.getElementById('footer-cat-title').innerText = t.footerCat;
    document.getElementById('footer-contact-title').innerText = t.footerContact;

    document.getElementById('cart-modal-title').innerHTML = `<i class="fa-solid fa-cart-shopping text-blue-600"></i> ${t.cartModalTitle}`;
    document.getElementById('cart-total-label').innerText = t.cartTotal;
    document.getElementById('checkout-btn').innerHTML = `<i class="fa-solid fa-credit-card"></i> ${t.cartCheckout}`;
}

function updateHeaderAuthUI() {
    const container = document.getElementById('auth-buttons-container');
    const premiumBtn = document.getElementById('premium-header-btn');
    const t = i18n[currentLang];

    if (currentUser) {
        const isPro = currentUser.isPro ? `<span class="bg-gradient-to-r from-amber-500 to-yellow-400 text-gray-950 font-black text-[10px] px-1.5 py-0.5 rounded hidden sm:flex items-center gap-0.5"><i class="fa-solid fa-crown"></i> PRO</span>` : '';

        container.innerHTML = `
                    <button onclick="navigateTo('profile')" title="${escapeHtml(currentUser.name || '')}" class="flex items-center gap-2 whitespace-nowrap bg-gray-100 dark:bg-gray-800 px-2.5 py-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                        <img src="${currentUser.avatar || 'https://picsum.photos/seed/user/100/100'}" alt="" class="w-6 h-6 rounded-full border border-blue-500 object-cover shrink-0">
                        <span translate="no" class="hidden md:block max-w-[8rem] truncate text-sm font-semibold text-gray-800 dark:text-gray-200">${escapeHtml(currentUser.name || '')}</span>
                                                ${isPro}
                        <span id="header-points" class="${myPoints.state === 'ok' ? '' : 'hidden '}flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400" title="Ballar"><i class="fa-solid fa-coins"></i><span class="n">${shopAvailable()}</span></span>
                    </button>
                `;
        if (premiumBtn) {
            document.getElementById('premium-btn-text').innerText = currentUser.isPro ? t.proActive : t.proSubscribe;
        }
    } else {
        container.innerHTML = `
                    <div class="flex items-center gap-2 whitespace-nowrap">
                        <button id="main-login-btn" onclick="openAuthModal()" class="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm whitespace-nowrap">
                            ${t.loginBtn}
                        </button>
                        <button id="main-register-btn" onclick="openAuthModal('register')" class="hidden sm:inline-block px-4 py-1.5 rounded-lg text-sm font-medium border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition whitespace-nowrap">
                            ${t.registerBtn}
                        </button>
                    </div>
                `;
        if (premiumBtn) {
            document.getElementById('premium-btn-text').innerText = t.proSubscribe;
        }
    }
    ensureMyPoints();
    ensureMyOrders();
    if (currentView === 'shop') renderShopBody();
}

// NAVIGATION CONTROLLER
function renderView(view, param = null) {
    currentView = view;
    if (view !== 'homework' && typeof hwStopEditor === 'function') hwStopEditor();
    const content = document.getElementById('app-content');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (view === 'home') renderHome(content);
    else if (view === 'catalog') renderCatalog(content);
    else if (view === 'pricing') renderPricingPage(content);
    else if (view === 'details') {
        selectedCourseId = param || 1;
        renderDetails(content, selectedCourseId);
    }
    else if (view === 'profile') renderProfile(content);
    else if (view === 'tasks') renderTasks(content);
    else if (view === 'contact') renderContact(content);
    else if (view === 'payment') renderPaymentPage(content);
    else if (view === 'shop') renderShop(content);
    else if (view === 'notfound') renderNotFound(content, param);
    else if (view === 'homework') renderHomework(content, param);

}

// Noto'g'ri manzil yoki yo'q kurs: 404 sahifasi
let notFoundPath = '';
function renderNotFound(container, path) {
    if (typeof path === 'string' && path) notFoundPath = path;
    const p = String(notFoundPath || location.hash.replace(/^#/, '') || '/');
    container.innerHTML = `
        <div class="py-16 max-w-3xl mx-auto grid md:grid-cols-[1fr_15rem] gap-10 items-center">
            <div>
                <p class="text-lg"><b class="text-gray-900 dark:text-white">404.</b> <span class="text-gray-500 dark:text-gray-400">Bu xato.</span></p>
                <p class="mt-3 text-gray-800 dark:text-gray-200"><span>So'ralgan</span> <b translate="no" class="break-all">${escapeHtml(p.length > 80 ? p.slice(0, 80) + '…' : p)}</b> <span>manzili EduFlow'da topilmadi.</span> <span class="text-gray-500 dark:text-gray-400">Bor-yo'g'i shu.</span></p>
                <p class="mt-3 text-gray-500 dark:text-gray-400">Havolani tekshirib ko'ring yoki bosh sahifaga qayting.</p>
                <div class="flex flex-wrap gap-3 mt-6">
                    <a href="index.html" class="px-5 py-2.5 rounded-xl font-bold text-white bg-violet-600 hover:bg-violet-700">Bosh sahifa</a>
                    <a href="catalog.html" class="px-5 py-2.5 rounded-xl font-bold text-violet-600 dark:text-violet-400 border-2 border-violet-500">Kurslar katalogi</a>
                </div>
            </div>
            <div class="text-violet-600 dark:text-violet-400 w-full max-w-[15rem] mx-auto md:order-none order-first" aria-hidden="true"><svg viewBox="0 0 260 260" class="w-full h-auto"> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M40 196 L118 182 L196 196 L196 214 L118 200 L40 214 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M118 182 L118 200"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M52 192 L106 182 M52 200 L104 191 M130 182 L184 192 M132 191 L184 200"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M150 150 L182 140 L190 166 L158 176 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M160 154 L180 148 M163 161 L183 155"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M64 140 L90 150 L82 174 L56 164 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M67 151 L84 157"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M78 92 L150 58 L210 96 L138 130 Z"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M106 104 L106 128 Q144 150 178 122 L178 100"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M150 94 L196 108 L200 140"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M192 138 L208 138 L212 160 L188 160 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M194 160 L192 168 M200 160 L200 170 M206 160 L208 168"/> <path fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="3" stroke-linejoin="round" d="M30 118 L44 106 L80 150 L66 162 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M66 162 L80 150 L84 170 Z"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M214 40 q10 -12 20 -2 q6 8 -6 14 q-6 3 -6 10 M222 72 l0 1"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M38 52 q8 -10 16 -2 q5 6 -4 11 q-5 2 -5 8 M45 78 l0 1"/> <path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M120 28 l0 12 M114 34 l12 0 M236 176 l0 10 M231 181 l10 0 M24 226 l0 8 M20 230 l8 0"/> </svg></div>
        </div>`;
}

// Bo'lim manzili: pageUrl('details', 5) -> 'course.html?id=5'
function pageUrl(view, param = null) {
    const file = PAGE_FILES[view] || 'index.html';
    const has = param !== null && param !== undefined && param !== '';
    if (view === 'details') return file + '?id=' + encodeURIComponent(has ? param : 1);
    if (view === 'catalog' && has) return file + '?c=' + encodeURIComponent(param);
    if (view === 'homework' && has) {
        const [id, task] = String(param).split('/');
        return file + '?id=' + encodeURIComponent(id) + (task !== undefined && task !== '' ? '&task=' + encodeURIComponent(task) : '');
    }
    return file;
}

// Boshqa bo'limga o'tish: boshqa sahifa ochiladi. Xuddi shu sahifa bo'lsa, shunchaki yangilaydi.
function navigateTo(view, param = null) {
    const same = view === PAGE_VIEW && (view !== 'details' || String(param || 1) === String(selectedCourseId));
    if (same) { renderView(view, param); return; }
    location.href = pageUrl(view, param);
}

function applyRoute() {
    const r = parseRoute();
    if (r.view === 'redirect') return;
    PAGE_VIEW = r.view; currentView = r.view;
    {
        renderView(r.view, r.view === 'details' ? (parseInt(r.arg) || 1) : (r.view === 'notfound' || r.view === 'homework') ? r.arg : null);
        if (r.view === 'catalog' && r.arg && categories.includes(r.arg)) {
            const sel = document.getElementById('category-filter');
            if (sel) { sel.value = r.arg; filterCourses(); }
        }
    }
    if (window.applyI18nAll) window.applyI18nAll();
}
// Bosh sahifada eski #/... havolasi bosilsa
window.addEventListener('hashchange', () => { if (document.body.dataset.page === 'home' || !document.body.dataset.page) { PAGE_VIEW = 'home'; applyRoute(); } });

// Brauzer sarlavhasi (tab nomi) har bir sahifa uchun
window.pageTitle = function (l) {
    const t = i18n[l];
    if (!t) return null;
    if (PAGE_VIEW === 'details') {
        const c = coursesList.find(x => x.id == selectedCourseId);
        return c ? (window.i18nTr ? window.i18nTr(c.title, l) : c.title) + ' - EduFlow' : null;
    }
    if (PAGE_VIEW === 'payment') return (payText[l] || payText.uz).resultTitle + ' - EduFlow';
    const map = { catalog: t.navCatalog, pricing: t.navPricing, tasks: t.navTasks, contact: t.navContact, shop: 'Edu-Shop', notfound: '404', homework: t.navTasks };
    return map[PAGE_VIEW] ? map[PAGE_VIEW] + ' - EduFlow' : null;
};
