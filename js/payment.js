// EduFlow: To'lov (demo va Payme / Click / Uzum), payment.html

// ===== KARTA ORQALI TO'LOV (DEMO) =====
// DIQQAT: bu demo to'lov. Karta ma'lumotlari hech qayerga yuborilmaydi va saqlanmaydi
// (na localStorage, na Firebase). Haqiqiy to'lov uchun Click / Payme / Uzum / Stripe kabi
// to'lov tizimining o'z to'lov sahifasini ulash kerak.
const cardText = {
    uz: {
        title: "Karta orqali to'lov", total: "Jami", count: "ta kurs", number: "KARTA RAQAMI", name: "KARTA EGASI", namePh: "ALI VALIYEV",
        exp: "AMAL QILISH MUDDATI", cvv: "CVV", pay: "To'lash", paying: "To'lov amalga oshirilmoqda...",
        note: "Demo to'lov: karta ma'lumotlari saqlanmaydi va hech qayerga yuborilmaydi.",
        errNumber: "Karta raqami noto'g'ri.", errName: "Karta egasining ismini kiriting.",
        errExp: "Amal qilish muddati noto'g'ri yoki tugagan.", errCvv: "CVV kodi noto'g'ri (3-4 raqam)."
    },
    en: {
        title: "Pay by card", total: "Total", count: "courses", number: "CARD NUMBER", name: "CARDHOLDER NAME", namePh: "JOHN SMITH",
        exp: "EXPIRY DATE", cvv: "CVV", pay: "Pay", paying: "Processing payment...",
        note: "Demo payment: card details are not stored or sent anywhere.",
        errNumber: "Invalid card number.", errName: "Enter the cardholder name.",
        errExp: "Invalid or expired expiry date.", errCvv: "Invalid CVV (3-4 digits)."
    },
    ru: {
        title: "Оплата картой", total: "Итого", count: "курсов", number: "НОМЕР КАРТЫ", name: "ВЛАДЕЛЕЦ КАРТЫ", namePh: "ALI VALIEV",
        exp: "СРОК ДЕЙСТВИЯ", cvv: "CVV", pay: "Оплатить", paying: "Выполняется оплата...",
        note: "Демо-оплата: данные карты не сохраняются и никуда не отправляются.",
        errNumber: "Неверный номер карты.", errName: "Введите имя владельца карты.",
        errExp: "Неверный или истёкший срок действия.", errCvv: "Неверный CVV (3-4 цифры)."
    }
};
function cardT() { return cardText[currentLang] || cardText.uz; }

// ===== HAQIQIY TO'LOV: Payme / Click / Uzum =====
// Server qismi: netlify/functions papkasi. To'lov tasdiqlanishi SERVERDA (to'lov tizimi bilan) amalga oshadi.
// Agar server funksiyalari yoki to'lov kalitlari sozlanmagan bo'lsa, sayt DEMO karta oynasiga qaytadi.
const payText = {
    uz: {
        chooseTitle: "To'lov usulini tanlang", total: "Jami", count: "ta kurs",
        payme: "Payme", click: "Click", uzum: "Uzum Bank",
        sub: { payme: "Karta orqali (Payme sahifasi)", click: "Karta yoki Click ilovasi", uzum: "Uzum Bank ilovasida" },
        redirecting: "To'lov sahifasiga o'tilmoqda...", errCreate: "Buyurtma yaratib bo'lmadi. Birozdan keyin qayta urinib ko'ring.",
        secure: "Karta ma'lumotlari to'lov tizimining o'z sahifasida kiritiladi, biz ularni ko'rmaymiz va saqlamaymiz.",
        uzumTitle: "Uzum Bank ilovasida to'lang", uzumOrder: "BUYURTMA RAQAMI", uzumAmount: "TO'LOV SUMMASI", copy: "Nusxalash", copied: "Nusxalandi",
        uzumSteps: "Uzum Bank ilovasini oching, \"To'lovlar\" bo'limidan \"%s\" xizmatini toping, buyurtma raqamini kiriting va to'lovni tasdiqlang.",
        waiting: "To'lov kutilmoqda...", close: "Yopish",
        resultTitle: "To'lov", checking: "To'lov tekshirilmoqda...", checkingNote: "Bu bir necha soniya olishi mumkin. Sahifani yopmang.",
        paid: "To'lov tasdiqlandi!", paidNote: "Kurslar profilingizga biriktirildi. Kursga oid topshiriqlar \"Topshiriqlar\" bo'limida paydo bo'ldi.",
        toTasks: "Topshiriqlarga o'tish", pendingLong: "To'lov hali tasdiqlanmadi. Agar to'lov qilgan bo'lsangiz, bir ozdan keyin qayta tekshiring.",
        recheck: "Qayta tekshirish", notFound: "Buyurtma topilmadi.", toCatalog: "Kurslar katalogiga qaytish",
        otherUser: "Bu buyurtma boshqa foydalanuvchiga tegishli. Tegishli hisobga kiring.",
        toast: "To'lov tasdiqlandi, kurslar profilingizga qo'shildi."
    },
    en: {
        chooseTitle: "Choose a payment method", total: "Total", count: "courses",
        payme: "Payme", click: "Click", uzum: "Uzum Bank",
        sub: { payme: "By card (Payme page)", click: "Card or Click app", uzum: "In the Uzum Bank app" },
        redirecting: "Redirecting to the payment page...", errCreate: "Could not create the order. Please try again later.",
        secure: "Card details are entered on the payment provider's own page. We never see or store them.",
        uzumTitle: "Pay in the Uzum Bank app", uzumOrder: "ORDER NUMBER", uzumAmount: "AMOUNT", copy: "Copy", copied: "Copied",
        uzumSteps: "Open the Uzum Bank app, find the \"%s\" service under Payments, enter the order number and confirm the payment.",
        waiting: "Waiting for payment...", close: "Close",
        resultTitle: "Payment", checking: "Checking your payment...", checkingNote: "This may take a few seconds. Please keep this page open.",
        paid: "Payment confirmed!", paidNote: "The courses were added to your profile. Course tasks now appear in the \"Tasks\" section.",
        toTasks: "Go to tasks", pendingLong: "The payment is not confirmed yet. If you have paid, please check again in a moment.",
        recheck: "Check again", notFound: "Order not found.", toCatalog: "Back to the course catalog",
        otherUser: "This order belongs to another user. Please sign in to the right account.",
        toast: "Payment confirmed, the courses were added to your profile."
    },
    ru: {
        chooseTitle: "Выберите способ оплаты", total: "Итого", count: "курсов",
        payme: "Payme", click: "Click", uzum: "Uzum Bank",
        sub: { payme: "Картой (страница Payme)", click: "Картой или в приложении Click", uzum: "В приложении Uzum Bank" },
        redirecting: "Переход на страницу оплаты...", errCreate: "Не удалось создать заказ. Попробуйте позже.",
        secure: "Данные карты вводятся на странице платёжной системы. Мы их не видим и не храним.",
        uzumTitle: "Оплатите в приложении Uzum Bank", uzumOrder: "НОМЕР ЗАКАЗА", uzumAmount: "СУММА", copy: "Копировать", copied: "Скопировано",
        uzumSteps: "Откройте приложение Uzum Bank, найдите в разделе «Платежи» сервис «%s», введите номер заказа и подтвердите оплату.",
        waiting: "Ожидание оплаты...", close: "Закрыть",
        resultTitle: "Оплата", checking: "Проверяем оплату...", checkingNote: "Это может занять несколько секунд. Не закрывайте страницу.",
        paid: "Оплата подтверждена!", paidNote: "Курсы добавлены в ваш профиль. Задания по курсам появились в разделе «Задания».",
        toTasks: "Перейти к заданиям", pendingLong: "Оплата пока не подтверждена. Если вы уже оплатили, проверьте ещё раз чуть позже.",
        recheck: "Проверить снова", notFound: "Заказ не найден.", toCatalog: "Вернуться в каталог",
        otherUser: "Этот заказ принадлежит другому пользователю. Войдите в нужный аккаунт.",
        toast: "Оплата подтверждена, курсы добавлены в ваш профиль."
    }
};
function payT() { return payText[currentLang] || payText.uz; }

const PENDING_KEY = 'eduflow_pending_orders'; // [{orderId, items, email, at}]
function getPending() { try { const a = JSON.parse(localStorage.getItem(PENDING_KEY)); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function setPending(list) { localStorage.setItem(PENDING_KEY, JSON.stringify(list)); }
const myEmail = () => (currentUser && currentUser.email ? currentUser.email.trim().toLowerCase() : '');

function payToast(msg) {
    const d = document.createElement('div');
    d.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-xl shadow-2xl';
    d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 4000);
}

async function fetchOrder(id) {
    const r = await fetch('/api/order-status?id=' + encodeURIComponent(id) + '&email=' + encodeURIComponent(myEmail()), { cache: 'no-store' });
    if (r.status === 404) return { status: 'not_found' };
    if (!r.ok) throw new Error('status ' + r.status);
    return r.json();
}

// To'langan buyurtmadagi kurslarni foydalanuvchiga biriktirish (server aytgan ro'yxat bo'yicha)
function grantPaidOrder(order) {
    const purchases = getPurchases(), have = new Set(purchases.map(x => x.id)), at = new Date().toISOString();
    order.items.forEach(id => { if (!have.has(id)) purchases.push({ id, at }); });
    savePurchases(purchases);
    setPending(getPending().filter(x => x.orderId !== order.orderId));
    cart = cart.filter(c => !order.items.includes(c.id));
    localStorage.setItem('eduflow_cart', JSON.stringify(cart));
    updateCartAndBookmarkCounts();
}

// Har bir sahifa ochilganda: avval boshlangan, lekin hali biriktirilmagan to'lovlarni tekshiradi
async function checkPendingOrders() {
    if (!currentUser) return;
    const mine = getPending().filter(p => p.email === myEmail());
    let granted = 0;
    for (const p of mine) {
        try {
            const o = await fetchOrder(p.orderId);
            if (o.status === 'paid' && o.owner) { grantPaidOrder(o); granted++; }
            else if (o.status === 'not_found' || o.status === 'cancelled' || Date.now() - p.at > 3 * 24 * 3600 * 1000) setPending(getPending().filter(x => x.orderId !== p.orderId));
        } catch (e) { /* server vaqtincha ishlamasa, keyingi safar urinib ko'riladi */ }
    }
    if (granted) { payToast(payT().toast); if (['catalog', 'details', 'profile', 'tasks', 'home'].includes(PAGE_VIEW)) renderView(PAGE_VIEW, PAGE_VIEW === 'details' ? selectedCourseId : null); }
}

function payModalEl() {
    let m = document.getElementById('pay-modal');
    if (!m) { m = document.createElement('div'); m.id = 'pay-modal'; document.body.appendChild(m); }
    m.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    m.onclick = e => { if (e.target === m) closePayModal(); };
    return m;
}
let payWatchTimer = null;
function closePayModal() {
    clearInterval(payWatchTimer); payWatchTimer = null;
    const m = document.getElementById('pay-modal');
    if (m) { m.innerHTML = ''; m.className = 'hidden'; }
}

async function openPaymentChooser() {
    let cfg = null;
    try {
        const r = await fetch('/api/payment-config', { cache: 'no-store' });
        if (r.ok && (r.headers.get('content-type') || '').includes('json')) { const j = await r.json(); if (j && Array.isArray(j.providers)) cfg = j; }
    } catch (e) { /* server yo'q (masalan Live Server) */ }
    if (!cfg || !cfg.providers.length) { openCardModal(); return; } // DEMO rejimi
    if (cart.some(c => c.teacher)) { alert("Ustoz kurslari uchun Payme / Click / Uzum orqali to'lov hali ulanmagan. Ustoz kurslarini savatdan olib tashlab, alohida urinib ko'ring."); return; }
    renderPayChooser(cfg);
}

const PAY_BRAND = { payme: 'bg-cyan-500 hover:bg-cyan-600', click: 'bg-sky-600 hover:bg-sky-700', uzum: 'bg-violet-600 hover:bg-violet-700' };
function renderPayChooser(cfg) {
    const c = payT();
    const total = cart.reduce((sum, it) => sum + (it.price || 0), 0);
    const m = payModalEl();
    m.dataset.uzumName = cfg.uzumServiceName || 'EduFlow';
    m.innerHTML = `
                <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto border border-gray-100 dark:border-gray-700">
                    <button type="button" onclick="closePayModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
                    <h3 class="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-wallet text-blue-600"></i> ${c.chooseTitle}</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mb-5">${c.total}: <b class="text-blue-600 dark:text-blue-400">${total.toLocaleString()} UZS</b> &middot; ${cart.length} ${c.count}</p>
                    <div class="space-y-3">
                        ${cfg.providers.map(pr => `
                        <button type="button" data-provider="${pr}" onclick="startPayment('${pr}')" class="pay-opt w-full ${PAY_BRAND[pr] || 'bg-blue-600'} text-white rounded-2xl px-5 py-4 text-left transition shadow-md flex items-center justify-between gap-3">
                            <span><span class="block text-lg font-extrabold">${c[pr] || pr}</span><span class="block text-xs opacity-90">${(c.sub && c.sub[pr]) || ''}</span></span>
                            <i class="fa-solid fa-chevron-right"></i>
                        </button>`).join('')}
                    </div>
                    <p id="pay-error" class="hidden mt-4 text-sm text-red-600 dark:text-red-400 font-medium"></p>
                    <p class="text-[11px] text-gray-400 text-center mt-5 flex items-center justify-center gap-1.5"><i class="fa-solid fa-shield-halved"></i> ${c.secure}</p>
                </div>`;
}

async function startPayment(provider) {
    const c = payT();
    if (!cart.length || !currentUser) return;
    const m = document.getElementById('pay-modal');
    const uzumName = (m && m.dataset.uzumName) || 'EduFlow';
    m.querySelectorAll('.pay-opt').forEach(b => { b.disabled = true; b.classList.add('opacity-60'); });
    const err = document.getElementById('pay-error'); if (err) err.classList.add('hidden');
    const ids = cart.map(i => i.id);
    try {
        const r = await fetch('/api/create-order', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: ids, email: myEmail(), provider, lang: currentLang })
        });
        const j = await r.json();
        if (!r.ok || !j.orderId) throw new Error(j.error || 'create_failed');
        const pend = getPending().filter(x => x.orderId !== j.orderId);
        pend.push({ orderId: j.orderId, items: ids, email: myEmail(), at: Date.now() });
        setPending(pend);
        if (j.payUrl) {
            if (err) { err.textContent = c.redirecting; err.classList.remove('hidden', 'text-red-600', 'dark:text-red-400'); err.classList.add('text-gray-500'); }
            location.href = j.payUrl; // to'lov tizimining o'z sahifasi
            return;
        }
        showUzumInstructions(j, uzumName);
    } catch (e) {
        console.error('To\'lov boshlanmadi:', e);
        m.querySelectorAll('.pay-opt').forEach(b => { b.disabled = false; b.classList.remove('opacity-60'); });
        if (err) { err.textContent = c.errCreate; err.classList.remove('hidden'); }
    }
}

function showUzumInstructions(order, serviceName) {
    const c = payT();
    const m = payModalEl();
    m.innerHTML = `
                <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto border border-gray-100 dark:border-gray-700">
                    <button type="button" onclick="closePayModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
                    <h3 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-mobile-screen text-violet-600"></i> ${c.uzumTitle}</h3>
                    <div class="grid grid-cols-1 gap-3 mb-4">
                        <div class="rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4">
                            <div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">${c.uzumOrder}</div>
                            <div class="flex items-center justify-between gap-3">
                                <span id="uzum-order-id" class="text-3xl font-extrabold tracking-widest text-gray-900 dark:text-white">${order.orderId}</span>
                                <button type="button" onclick="copyUzumOrder(this)" class="px-3 py-1.5 text-xs font-bold bg-violet-600 hover:bg-violet-700 text-white rounded-lg">${c.copy}</button>
                            </div>
                        </div>
                        <div class="rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4">
                            <div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1">${c.uzumAmount}</div>
                            <div class="text-xl font-extrabold text-blue-600 dark:text-blue-400">${Number(order.amount).toLocaleString()} UZS</div>
                        </div>
                    </div>
                    <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">${c.uzumSteps.replace('%s', escapeHtml(serviceName))}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2"><i class="fa-solid fa-spinner fa-spin"></i> ${c.waiting}</p>
                </div>`;
    clearInterval(payWatchTimer);
    payWatchTimer = setInterval(async () => {
        if (!document.getElementById('uzum-order-id')) { clearInterval(payWatchTimer); return; }
        try {
            const o = await fetchOrder(order.orderId);
            if (o.status === 'paid' && o.owner) {
                clearInterval(payWatchTimer);
                grantPaidOrder(o);
                closePayModal();
                payToast(c.toast);
                navigateTo('tasks');
            }
        } catch (e) { /* keyingi urinishda */ }
    }, 4000);
}

function copyUzumOrder(btn) {
    const id = document.getElementById('uzum-order-id').textContent.trim();
    const done = () => { const old = btn.textContent; btn.textContent = payT().copied; setTimeout(() => { btn.textContent = old; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(id).then(done, () => { }); else done();
}

// To'lov tizimidan qaytgandan keyingi natija sahifasi (payment.html)
function renderPaymentPage(content) {
    const c = payT();
    const qs = new URLSearchParams(location.search);
    const last = getPending().slice(-1)[0];
    const orderId = qs.get('order') || (last && last.orderId) || '';
    content.innerHTML = `<div class="max-w-lg mx-auto text-center py-16"><div id="pay-result" class="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl p-10"></div></div>`;
    const box = document.getElementById('pay-result');
    const show = (icon, title, note, extra = '') => { box.innerHTML = `<div class="text-5xl mb-4">${icon}</div><h2 class="text-2xl font-bold mb-2 text-gray-900 dark:text-white">${title}</h2><p class="text-gray-500 dark:text-gray-400 mb-6">${note}</p>${extra}`; };
    const btn = (label, onclick) => `<button onclick="${onclick}" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition">${label}</button>`;
    if (!/^\d{9}$/.test(orderId)) { show('<i class="fa-solid fa-circle-question text-gray-400"></i>', c.notFound, '', btn(c.toCatalog, "navigateTo('catalog')")); return; }
    if (!currentUser) { openAuthModal(); }
    let tries = 0;
    const check = async () => {
        show('<i class="fa-solid fa-spinner fa-spin text-blue-600"></i>', c.checking, c.checkingNote);
        try {
            const o = await fetchOrder(orderId);
            if (o.status === 'not_found') { show('<i class="fa-solid fa-circle-question text-gray-400"></i>', c.notFound, '', btn(c.toCatalog, "navigateTo('catalog')")); return; }
            if (o.status === 'paid') {
                if (!currentUser) { show('<i class="fa-solid fa-circle-check text-green-500"></i>', c.paid, c.otherUser); return; }
                if (!o.owner) { show('<i class="fa-solid fa-circle-exclamation text-amber-500"></i>', c.paid, c.otherUser); return; }
                grantPaidOrder(o);
                show('<i class="fa-solid fa-circle-check text-green-500"></i>', c.paid, c.paidNote, btn(c.toTasks, "navigateTo('tasks')"));
                return;
            }
            if (++tries < 20) { setTimeout(check, 3000); return; } // ~1 daqiqa kutamiz
            show('<i class="fa-solid fa-hourglass-half text-amber-500"></i>', c.resultTitle, c.pendingLong, btn(c.recheck, 'location.reload()'));
        } catch (e) {
            if (++tries < 20) setTimeout(check, 3000);
            else show('<i class="fa-solid fa-hourglass-half text-amber-500"></i>', c.resultTitle, c.pendingLong, btn(c.recheck, 'location.reload()'));
        }
    };
    check();
}

function processCheckout() {
    if (cart.length === 0) return;
    if (!currentUser) { closeCartModal(); openAuthModal(); return; }
    closeCartModal();
    openPaymentChooser();
}

function openCardModal() {
    const c = cardT();
    const total = cart.reduce((sum, it) => sum + (it.price || 0), 0);
    let m = document.getElementById('card-modal');
    if (!m) { m = document.createElement('div'); m.id = 'card-modal'; document.body.appendChild(m); }
    m.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    m.onclick = e => { if (e.target === m) closeCardModal(); };
    const inp = 'w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900 dark:text-white';
    const lbl = 'block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1';
    m.innerHTML = `
                <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto border border-gray-100 dark:border-gray-700">
                    <button type="button" onclick="closeCardModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
                    <h3 class="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-credit-card text-blue-600"></i> ${c.title}</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mb-5">${c.total}: <b class="text-blue-600 dark:text-blue-400">${total.toLocaleString()} UZS</b> &middot; ${cart.length} ${c.count}</p>
                    <form onsubmit="submitCardPayment(event)" class="space-y-4" autocomplete="on">
                        <div>
                            <label class="${lbl}" for="card-number">${c.number} <span id="card-brand" class="ml-1 text-blue-600 dark:text-blue-400 font-bold"></span></label>
                            <input type="text" id="card-number" name="cardnumber" autocomplete="cc-number" inputmode="numeric" maxlength="23" placeholder="0000 0000 0000 0000" oninput="formatCardNumber(this)" required class="${inp} tracking-wider">
                        </div>
                        <div>
                            <label class="${lbl}" for="card-name">${c.name}</label>
                            <input type="text" id="card-name" name="ccname" autocomplete="cc-name" maxlength="60" placeholder="${c.namePh}" required class="${inp} uppercase">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="${lbl}" for="card-exp">${c.exp}</label>
                                <input type="text" id="card-exp" name="cc-exp" autocomplete="cc-exp" inputmode="numeric" maxlength="5" placeholder="MM/YY" oninput="formatCardExp(this)" required class="${inp}">
                            </div>
                            <div>
                                <label class="${lbl}" for="card-cvv">${c.cvv}</label>
                                <input type="password" id="card-cvv" name="cvc" autocomplete="cc-csc" inputmode="numeric" maxlength="4" placeholder="•••" oninput="this.value=this.value.replace(/\\D/g,'')" required class="${inp}">
                            </div>
                        </div>
                        <p id="card-error" class="hidden text-sm text-red-600 dark:text-red-400 font-medium"></p>
                        <button type="submit" id="card-pay-btn" class="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2"><i class="fa-solid fa-lock"></i> ${c.pay} ${total.toLocaleString()} UZS</button>
                        <p class="text-[11px] text-gray-400 text-center flex items-center justify-center gap-1.5"><i class="fa-solid fa-shield-halved"></i> ${c.note}</p>
                    </form>
                </div>`;
    setTimeout(() => { const el = document.getElementById('card-number'); if (el) el.focus(); }, 50);
}

function closeCardModal() {
    const m = document.getElementById('card-modal');
    if (m) { m.innerHTML = ''; m.className = 'hidden'; } // karta ma'lumotlari sahifada qolmasligi uchun tozalanadi
}

function cardBrand(num) {
    if (/^4/.test(num)) return 'VISA';
    if (/^(5[1-5]|2[2-7])/.test(num)) return 'Mastercard';
    if (/^8600/.test(num)) return 'UzCard';
    if (/^9860/.test(num)) return 'Humo';
    return '';
}

function formatCardNumber(el) {
    const digits = el.value.replace(/\D/g, '').slice(0, 19);
    el.value = digits.replace(/(.{4})/g, '$1 ').trim();
    const b = document.getElementById('card-brand');
    if (b) b.textContent = cardBrand(digits);
}

function formatCardExp(el) {
    let d = el.value.replace(/\D/g, '').slice(0, 4);
    if (d.length >= 3) d = d.slice(0, 2) + '/' + d.slice(2);
    el.value = d;
}

function luhnOk(num) {
    let sum = 0, alt = false;
    for (let i = num.length - 1; i >= 0; i--) {
        let n = parseInt(num[i], 10);
        if (alt) { n *= 2; if (n > 9) n -= 9; }
        sum += n; alt = !alt;
    }
    return sum % 10 === 0;
}

function cardError(msg) {
    const e = document.getElementById('card-error');
    if (e) { e.textContent = msg; e.classList.remove('hidden'); }
}

function submitCardPayment(e) {
    e.preventDefault();
    const c = cardT();
    const num = document.getElementById('card-number').value.replace(/\s/g, '');
    const name = document.getElementById('card-name').value.trim();
    const exp = document.getElementById('card-exp').value.trim();
    const cvv = document.getElementById('card-cvv').value.trim();
    if (!/^\d{13,19}$/.test(num) || !luhnOk(num)) return cardError(c.errNumber);
    if (name.length < 3) return cardError(c.errName);
    const mm = /^(\d{2})\/(\d{2})$/.exec(exp);
    const month = mm ? parseInt(mm[1], 10) : 0, year = mm ? 2000 + parseInt(mm[2], 10) : 0;
    // karta oyning oxirigacha amal qiladi
    if (!mm || month < 1 || month > 12 || new Date(year, month, 1) <= new Date()) return cardError(c.errExp);
    if (!/^\d{3,4}$/.test(cvv)) return cardError(c.errCvv);
    const btn = document.getElementById('card-pay-btn');
    btn.disabled = true; btn.classList.add('opacity-60');
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${c.paying}`;
    // Demo: haqiqiy to'lov tizimiga so'rov yuborilmaydi, qisqa kutishdan so'ng to'lov "muvaffaqiyatli" bo'ladi.
    setTimeout(() => { closeCardModal(); completeCheckout(); }, 1200);
}

function completeCheckout() {
    if (cart.length === 0 || !currentUser) return;
    // Sotib olingan kurslarni foydalanuvchiga biriktirish
    const purchases = getPurchases(), have = new Set(purchases.map(p => p.id)), at = new Date().toISOString();
    cart.forEach(c => { if (!have.has(c.id)) purchases.push({ id: c.id, at }); });
    savePurchases(purchases);
    alert("To'lov muvaffaqiyatli amalga oshirildi! Kurslar profilingizga biriktirildi. Kursga oid topshiriqlar \"Topshiriqlar\" bo'limida paydo bo'ldi.");
    cart = [];
    localStorage.setItem('eduflow_cart', JSON.stringify(cart));
    updateCartAndBookmarkCounts();
    closeCartModal();
    navigateTo('tasks');
}
