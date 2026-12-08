// EduFlow: Bulut (Firestore), foydalanuvchilar, PRO holati, umumiy yordamchi funksiyalar

let cloudState = 'off'; // off | connecting | on | error

function cloudConfigured() {
    return typeof firebase !== 'undefined' && FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('YOUR_');
}

function initCloud() {
    if (!cloudConfigured()) return;
    try {
        firebase.initializeApp(FIREBASE_CONFIG);
        cloudDb = firebase.firestore();
        cloudState = 'connecting';
        cloudDb.collection('users').onSnapshot(snap => {
            const list = [];
            snap.forEach(d => list.push(d.data()));
            cloudState = 'on';
            localStorage.setItem(USERS_KEY, JSON.stringify(list)); // kesh
            mergeCloudPurchases(list);
            syncProFromCloud(list);

        }, err => {
            console.error('Firestore xatosi:', err);
            cloudState = 'error';

        });
    } catch (e) {
        console.error('Firebase init xatosi:', e);
        cloudState = 'error';
    }
}

// PRO holati uchun Firestore asosiy manba. Brauzerdagi nusxa PRO ni faqat
// sotib olish yoki muddat tugashida (writePro = true) bulutga yozadi.
function cloudUpsertUser(user, registeredAt, writePro) {
    if (!cloudDb) return;
    // Hujjat ID si birinchi ro'yxatdan o'tgan emaildan olinadi va o'zgarmaydi
    if (!user.cloudId) {
        user.cloudId = encodeURIComponent(user.email.trim().toLowerCase());
        if (currentUser && currentUser.email === user.email) {
            localStorage.setItem('eduflow_current_user', JSON.stringify(user));
        }
    }
    const ref = cloudDb.collection('users').doc(user.cloudId);
    const data = { name: user.name, email: user.email.trim() };
    const pro = { isPro: !!user.isPro };
    if (user.proUntil) { pro.proPlan = user.proPlan || 'monthly'; pro.proUntil = user.proUntil; }
    if (writePro) {
        // Darhol yoziladi, shunda keyingi snapshot xaridni bekor qilib qo'ymaydi
        Object.assign(data, pro);
        ref.set(data, { merge: true }).catch(err => { console.error('Firestore yozish xatosi:', err); cloudState = 'error'; });
        return;
    }
    ref.get().then(doc => {
        if (doc.exists) {
            const d = doc.data();
            if (d.deleted) return; // o'chirilgan akkaunt
            if (d.name === data.name && d.email === data.email) return; // o'zgarish yo'q
        } else {
            Object.assign(data, pro);
            data.registeredAt = registeredAt || new Date().toISOString();
        }
        return ref.set(data, { merge: true });
    }).catch(err => { console.error('Firestore yozish xatosi:', err); cloudState = 'error'; });
}

// Bulutdagi PRO holatini joriy foydalanuvchiga ko'chirish (admin olib tashlasa yoki boshqa qurilmada sotib olinsa)
function syncProFromCloud(cloudUsers) {
    if (!currentUser || currentUser.isAdmin || !currentUser.email) return;
    const key = currentUser.email.trim().toLowerCase();
    const me = cloudUsers.find(u => !u.deleted && (u.email || '').toLowerCase() === key);
    if (!me) return;
    const isPro = isProActive(me);
    const proUntil = isPro ? (me.proUntil || null) : null;
    if (!!currentUser.isPro === isPro && (currentUser.proUntil || null) === proUntil) return;
    currentUser.isPro = isPro;
    if (proUntil) { currentUser.proUntil = proUntil; currentUser.proPlan = me.proPlan || 'monthly'; }
    else { delete currentUser.proUntil; delete currentUser.proPlan; }
    localStorage.setItem('eduflow_current_user', JSON.stringify(currentUser));
    updateHeaderAuthUI();
    if (currentView === 'pricing') navigateTo('pricing');
}

function registerUserInRegistry(user, oldEmail, writePro) {
    if (!user || user.isAdmin || !user.email) return;
    const list = getUsers();
    const lookup = (oldEmail || user.email).trim().toLowerCase();
    const i = list.findIndex(u => (u.email || '').toLowerCase() === lookup);
    let registeredAt, dirty = false;
    if (i === -1) {
        registeredAt = new Date().toISOString();
        list.push({ name: user.name, email: user.email.trim(), registeredAt, isPro: !!user.isPro, ...(user.proUntil ? { proPlan: user.proPlan || 'monthly', proUntil: user.proUntil } : {}) });
        dirty = true;
    } else {
        registeredAt = list[i].registeredAt;
        // Bulut ulangan bo'lsa, PRO faqat sotib olish/muddat tugashida o'zgaradi
        const proWrite = writePro || !cloudDb;
        if (list[i].name !== user.name || list[i].email !== user.email.trim() || (proWrite && (!!list[i].isPro !== !!user.isPro || (user.proUntil && list[i].proUntil !== user.proUntil)))) {
            list[i].name = user.name;
            list[i].email = user.email.trim();
            if (proWrite) {
                list[i].isPro = !!user.isPro;
                if (user.proUntil) { list[i].proPlan = user.proPlan || 'monthly'; list[i].proUntil = user.proUntil; }
            }
            dirty = true;
        }
    }
    if (dirty) saveUsers(list);
    cloudUpsertUser(user, registeredAt, writePro);
}

function fmtDate(v) {
    const d = new Date(v);
    return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
}
function isProActive(u) { return !!(u && u.isPro && (!u.proUntil || new Date(u.proUntil) > new Date())); }
function proStatusText(u) {
    if (!u || !u.isPro || !u.proUntil) return '';
    const left = Math.max(0, Math.ceil((new Date(u.proUntil) - new Date()) / 86400000));
    return `PRO ${fmtDate(u.proUntil)} gacha (${left} kun qoldi)`;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// O'chirilgan akkountga kirgan foydalanuvchiga qizil ogohlantirish chiqarish
function checkAccountStatus() {
    const banner = document.getElementById('account-missing-banner');
    if (!banner) return;
    let missing = false;
    if (currentUser && !currentUser.isAdmin && currentUser.email) {
        const key = currentUser.email.trim().toLowerCase();
        const entry = getUsers().find(u => (u.email || '').toLowerCase() === key);
        missing = !!(entry && entry.deleted);
    }
    banner.classList.toggle('hidden', !missing);
}
