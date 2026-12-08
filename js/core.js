// EduFlow: Ilova holati, sahifalar marshruti, foydalanuvchilar reyestri, Firebase sozlamalari, ballar

// APP STATE
let currentUser = JSON.parse(localStorage.getItem('eduflow_current_user')) || null;
if (currentUser && currentUser.isAdmin) { currentUser = null; localStorage.removeItem('eduflow_current_user'); }
let bookmarks = JSON.parse(localStorage.getItem('eduflow_bookmarks')) || [];
let cart = JSON.parse(localStorage.getItem('eduflow_cart')) || [];
let isDarkMode = localStorage.getItem('eduflow_theme') === 'dark';
let currentLang = localStorage.getItem('eduflow_lang') || 'uz';
// ===== SAHIFALAR: har bir bo'lim alohida HTML fayl =====
// index.html (bosh), catalog.html[?c=Dizayn], course.html?id=5, pricing.html, profile.html, tasks.html,
// homework.html?id=3[&task=2], contact.html, shop.html, payment.html?order=...
// Har bir sahifa <body data-page="..."> orqali qaysi bo'lim ekanini aytadi.
// Ustozlar sayti alohida fayl: teacher.html.
const PAGE_FILES = { home: 'index.html', catalog: 'catalog.html', details: 'course.html', pricing: 'pricing.html', profile: 'profile.html', tasks: 'tasks.html', homework: 'homework.html', contact: 'contact.html', shop: 'shop.html', payment: 'payment.html' };
// Eski manzillar (#/catalog, #/course/5 ...) uchun
const ROUTE_NAMES = { '': 'home', catalog: 'catalog', pricing: 'pricing', course: 'details', profile: 'profile', tasks: 'tasks', contact: 'contact', payment: 'payment', shop: 'shop', homework: 'homework' };
let PAGE_VIEW = (document.body && document.body.dataset.page) || 'home';
function parseRoute() {
    const qs = new URLSearchParams(location.search);
    if (PAGE_VIEW === 'home' && /^#\/?[^\s]/.test(location.hash)) {
        // Eski hash havola: yangi sahifaga yo'naltirish yoki 404
        const parts = location.hash.replace(/^#\/?/, '').split('/');
        let arg = parts.slice(1).join('/');
        try { arg = decodeURIComponent(arg); } catch (e) { }
        const view = ROUTE_NAMES[parts[0]];
        if (view === undefined) return { view: 'notfound', arg: location.hash.replace(/^#/, '') };
        if (view !== 'home') { location.replace(pageUrl(view, arg || null)); return { view: 'redirect', arg: '' }; }
        history.replaceState(null, '', location.pathname + location.search);
        return { view: 'home', arg: '' };
    }
    if (PAGE_VIEW === 'details') return { view: 'details', arg: qs.get('id') || '' };
    if (PAGE_VIEW === 'catalog') return { view: 'catalog', arg: qs.get('c') || '' };
    if (PAGE_VIEW === 'homework') { const id = qs.get('id') || '', task = qs.get('task'); return { view: 'homework', arg: id + (id && task !== null && task !== '' ? '/' + task : '') }; }
    return { view: PAGE_VIEW, arg: '' };
}
let currentView = PAGE_VIEW;
let selectedCourseId = 1;

// ===== FOYDALANUVCHILAR REYESTRI (real vaqtda sanash) =====
const USERS_KEY = 'eduflow_users';
const userChannel = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('eduflow_users_channel') : null;

function getUsers() {
    try {
        const u = JSON.parse(localStorage.getItem(USERS_KEY));
        return Array.isArray(u) ? u : [];
    } catch (e) { return []; }
}

function saveUsers(list) {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
    if (userChannel) userChannel.postMessage('users-updated');

}

// ===== FIREBASE (Firestore) SOZLAMALARI =====
// Firebase Console > Project settings > Your apps > Web app (</>) dan olingan kalitlarni shu yerga qo'ying.
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCxIi1qDBVVBBFNRJUBm7hVRJM_QgUgMKA",
    authDomain: "eduflow-92e86.firebaseapp.com",
    projectId: "eduflow-92e86",
    appId: "1:249900542704:web:93adea6f1ad23e71b0f035"
};

let cloudDb = null;

// ===== BALLAR: ustozlar beradi (teacher.html); o'quvchi profilida va sarlavhada ko'rinadi =====
let myPoints = { key: '', balance: 0, log: [], state: 'off' }, myPointsUnsub = null;
function pointsKey(email) { return encodeURIComponent(String(email || '').trim().toLowerCase()); }
function ensureMyPoints() {
    const key = currentUser && currentUser.email ? pointsKey(currentUser.email) : '';
    if (key === myPoints.key && myPoints.state !== 'off') return;
    if (myPointsUnsub) { myPointsUnsub(); myPointsUnsub = null; }
    myPoints = { key, balance: 0, log: [], state: key && cloudDb ? 'loading' : 'off' };
    if (!key || !cloudDb) { refreshMyPointsUI(); return; }
    myPointsUnsub = cloudDb.collection('points').doc(key).onSnapshot(d => {
        if (myPoints.key !== key) return;
        myPoints.balance = d.exists ? (+d.data().balance || 0) : 0;
        cloudDb.collection('pointLog').where('key', '==', key).get().then(s => {
            if (myPoints.key !== key) return;
            myPoints.log = s.docs.map(x => x.data()).sort((x, y) => (y.createdAt || '').localeCompare(x.createdAt || '')).slice(0, 100);
            myPoints.state = 'ok'; refreshMyPointsUI();
        }).catch(err => { console.warn('Ball tarixi:', err.message); if (myPoints.key === key) { myPoints.state = 'ok'; refreshMyPointsUI(); } });
    }, err => { console.warn('Ballar:', err.message); if (myPoints.key === key) { myPoints.state = 'error'; refreshMyPointsUI(); } });
}
function refreshMyPointsUI() {
    const h = document.getElementById('header-points');
    if (h) {
        h.classList.toggle('hidden', myPoints.state !== 'ok');
        const n = h.querySelector('.n'); if (n) n.textContent = shopAvailable();
        const res = shopReserved();
        h.title = res ? `${myPoints.balance} ball, ${res} band qilingan (Edu-Shop)` : 'Ballar';
    }
    const b = document.getElementById('my-points-body');
    if (b) b.innerHTML = myPointsBodyHtml();
    const hh = document.getElementById('my-points-history');
    if (hh) hh.innerHTML = myPointsHistoryHtml();
    if (currentView === 'shop') renderShopBody();
    if ((b || hh || currentView === 'shop') && window.applyI18nAll) window.applyI18nAll();
}
function myPointsStatusHtml() {
    const s = myPoints.state, muted = 'text-sm text-gray-500 dark:text-gray-400';
    if (s === 'off') return `<p class="${muted}">Ballarni ko'rish uchun internet aloqasi kerak.</p>`;
    if (s === 'loading') return `<p class="${muted}">Yuklanmoqda...</p>`;
    if (s === 'error') return `<p class="text-sm text-red-600 dark:text-red-400">Ballarni yuklab bo'lmadi.</p>`;
    return '';
}
// Profil tepasida: joriy ball
function myPointsBodyHtml() {
    const st = myPointsStatusHtml(); if (st) return st;
    const n = myPoints.log.length;
    return `<div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0"><i class="fa-solid fa-coins text-3xl text-amber-500"></i></div>
            <div class="flex-1"><div class="text-4xl font-black text-gray-900 dark:text-white">${shopAvailable()}</div><div class="text-sm text-gray-500 dark:text-gray-400"><span>Joriy ball</span>${shopReserved() ? ` · <span>${shopReserved()}</span> <span>band qilingan</span> <a href="shop.html" class="text-blue-600 dark:text-blue-400 hover:underline">(Edu-Shop)</a>` : ''}</div></div>
            ${n ? `<a href="#my-points-history-title" onclick="event.preventDefault();document.getElementById('my-points-history-title').scrollIntoView({behavior:'smooth'})" class="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0"><span>Ball tarixi</span> <i class="fa-solid fa-arrow-down"></i></a>` : ''}
        </div>`;
}
// Profil pastida: ball tarixi
function myPointsHistoryHtml() {
    const st = myPointsStatusHtml(); if (st) return st;
    if (!myPoints.log.length) return `<p class="text-sm text-gray-500 dark:text-gray-400">Hali ball yo'q. Ustozingiz darsdagi faolligingiz uchun ball beradi.</p>`;
    const two = n => String(n).padStart(2, '0');
    const dt = iso => { const d = new Date(iso); return isNaN(d) ? '' : two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()); };
    return `<ul class="divide-y divide-gray-100 dark:divide-gray-700">${myPoints.log.map(l => `
            <li class="py-3 flex items-center gap-3">
                <span class="font-black text-lg w-16 shrink-0 ${l.delta > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}">${l.delta > 0 ? '+' : ''}${l.delta}</span>
                <div class="flex-1 min-w-0" translate="no"><div class="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">${escapeHtml(l.reason || l.groupName || '-')}</div><div class="text-xs text-gray-500 dark:text-gray-400 truncate">${escapeHtml(l.teacherName || '')}${l.groupName && l.reason ? ' · ' + escapeHtml(l.groupName) : ''}</div></div>
                <span class="text-xs text-gray-400 shrink-0 text-right">${dt(l.createdAt)}</span>
            </li>`).join('')}</ul>`;
}
