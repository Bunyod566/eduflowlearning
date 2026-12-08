// EduFlow: PRO Tariflar (pricing.html) va PRO obuna oynasi

// PRICING PAGE VIEW
function renderPricingPage(container) {
    const t = i18n[currentLang];
    const pt = proPlanTexts[currentLang] || proPlanTexts.uz;
    const hasPro = isProActive(currentUser);
    container.innerHTML = `
                <div class="max-w-5xl mx-auto py-8">
                    <div class="text-center max-w-2xl mx-auto mb-12">
                        <span class="px-3 py-1 bg-amber-500/10 text-amber-500 font-bold text-xs rounded-full uppercase tracking-wider inline-block mb-3">${t.pricingBadge}</span>
                        <h1 class="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">${t.pricingTitle}</h1>
                        <p class="text-gray-600 dark:text-gray-400 text-base">${t.pricingDesc}</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-stretch">
                        
                        <!-- FREE PLAN -->
                        <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                            <div>
                                <div class="flex justify-between items-center mb-4">
                                    <h3 class="text-2xl font-bold text-gray-900 dark:text-white">${t.freeStatus}</h3>
                                    <span class="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-semibold text-xs rounded-full">${t.freeBadge}</span>
                                </div>
                                <p class="text-xs text-gray-500 dark:text-gray-400 mb-6">${t.freeSub}</p>
                                
                                <div class="text-4xl font-black text-gray-900 dark:text-white mb-6">
                                    ${t.freePrice}
                                </div>

                                <ul class="space-y-4 text-sm text-gray-600 dark:text-gray-300 mb-8">
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-check text-green-500"></i> ${t.freeF1}</li>
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-check text-green-500"></i> ${t.freeF2}</li>
                                    <li class="flex items-center gap-3 text-gray-400"><i class="fa-solid fa-xmark text-red-400"></i> ${t.freeF3}</li>
                                    <li class="flex items-center gap-3 text-gray-400"><i class="fa-solid fa-xmark text-red-400"></i> ${t.freeF4}</li>
                                    <li class="flex items-center gap-3 text-gray-400"><i class="fa-solid fa-xmark text-red-400"></i> ${t.freeF5}</li>
                                </ul>
                            </div>

                            <button onclick="navigateTo('catalog')" class="w-full py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-bold rounded-xl transition text-center">
                                ${t.btnBuySingle}
                            </button>
                        </div>

                        <!-- PRO PLAN -->
                        <div class="bg-gradient-to-b from-gray-900 to-gray-800 text-white rounded-3xl p-8 border-2 border-amber-500 shadow-2xl relative flex flex-col justify-between overflow-hidden">
                            <div class="absolute -top-3 -right-3 bg-amber-500 text-gray-950 font-black text-xs px-8 py-2 rounded-bl-xl uppercase tracking-wider transform rotate-12 shadow-lg">
                                ${t.proRecommended}
                            </div>

                            <div>
                                <div class="flex justify-between items-center mb-4">
                                    <h3 class="text-2xl font-bold flex items-center gap-2">
                                        <i class="fa-solid fa-crown text-amber-500"></i> ${t.proStatusTitle}
                                    </h3>
                                    <span class="px-3 py-1 bg-amber-500/20 text-amber-400 font-bold text-xs rounded-full uppercase">Premium</span>
                                </div>
                                <p class="text-xs text-gray-400 mb-6">${t.proSub}</p>
                                
                                <div class="text-4xl font-black text-white mb-2">
                                    ${t.proPrice}
                                </div>
                                <div class="text-sm font-semibold text-amber-300 mb-6">${pt.yr}</div>

                                <ul class="space-y-4 text-sm text-gray-200 mb-8">
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-amber-400"></i> ${t.proF1}</li>
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-amber-400"></i> ${t.proF2}</li>
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-amber-400"></i> ${t.proF3}</li>
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-amber-400"></i> ${t.proF4}</li>
                                    <li class="flex items-center gap-3"><i class="fa-solid fa-circle-check text-amber-400"></i> ${t.proF5}</li>
                                </ul>
                            </div>

                            <div class="relative">
                                <div class="space-y-3${hasPro ? ' opacity-30 blur-[1px] pointer-events-none select-none' : ''}"${hasPro ? ' aria-hidden="true"' : ''}>
                                    <button ${hasPro ? 'disabled tabindex="-1"' : `onclick="openPremiumModal('monthly')"`} class="w-full py-3.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:brightness-110 text-gray-950 font-black rounded-xl shadow-lg transition flex items-center justify-center gap-2">
                                        <i class="fa-solid fa-bolt"></i> ${pt.m}
                                    </button>
                                    <button ${hasPro ? 'disabled tabindex="-1"' : `onclick="openPremiumModal('yearly')"`} class="w-full py-3.5 border-2 border-amber-400 text-amber-300 hover:bg-amber-400/10 font-black rounded-xl transition flex items-center justify-center gap-2">
                                        <i class="fa-solid fa-calendar-check"></i> ${pt.y}
                                    </button>
                                </div>
                                ${hasPro ? `<div class="absolute inset-0 rounded-xl bg-gray-900/80 border-2 border-amber-500 flex flex-col items-center justify-center text-center px-3">
                                    <div class="text-2xl font-black text-amber-400 flex items-center gap-2"><i class="fa-solid fa-crown"></i> ${pt.owned}</div>
                                    ${proStatusText(currentUser) ? `<div class="text-xs text-gray-300 mt-1">${proStatusText(currentUser)}</div>` : ''}
                                </div>` : ''}
                            </div>
                        </div>

                    </div>
                </div>
            `;
}

// ===== PRO TARIFLAR: 1 oylik va 1 yillik =====
const PRO_PLANS = {
    monthly: { price: 30000, months: 1, label: '1 oylik' },
    yearly: { price: 360000, months: 12, label: '1 yillik' }
};
const proPlanTexts = {
    uz: { m: "1 oylik \u2014 30,000 UZS", y: "1 yillik \u2014 360,000 UZS", yr: "yoki 360,000 UZS / yil", owned: "Sizda" },
    en: { m: "1 month \u2014 30,000 UZS", y: "1 year \u2014 360,000 UZS", yr: "or 360,000 UZS / year", owned: "You have it" },
    ru: { m: "1 \u043c\u0435\u0441\u044f\u0446 \u2014 30,000 UZS", y: "1 \u0433\u043e\u0434 \u2014 360,000 UZS", yr: "\u0438\u043b\u0438 360,000 UZS / \u0433\u043e\u0434", owned: "\u0423 \u0432\u0430\u0441 \u0435\u0441\u0442\u044c" }
};
let selectedProPlan = 'monthly';

function addMonths(date, n) {
    const d = new Date(date), day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
    return d;
}

function persistCurrentUser() { localStorage.setItem('eduflow_current_user', JSON.stringify(currentUser)); }

// Muddati tugagan PRO ni o'chirish; eski (muddatsiz) PRO ga 1 oy berish
function enforceProExpiry() {
    if (!currentUser || currentUser.isAdmin || !currentUser.isPro) return;
    if (!currentUser.proUntil) {
        currentUser.proPlan = 'monthly';
        currentUser.proUntil = addMonths(new Date(), 1).toISOString();
        persistCurrentUser();
        registerUserInRegistry(currentUser, null, true);
        return;
    }
    if (new Date(currentUser.proUntil) <= new Date()) {
        currentUser.isPro = false;
        persistCurrentUser();
        registerUserInRegistry(currentUser, null, true);
        updateHeaderAuthUI();
        alert("PRO obunangiz muddati tugadi. Yangilash uchun \"PRO Tariflar\" bo'limiga o'ting.");
    }
}

function selectProPlan(plan) {
    if (!PRO_PLANS[plan]) plan = 'monthly';
    selectedProPlan = plan;
    const on = 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 ring-2 ring-amber-400';
    const off = 'border-gray-200 dark:border-gray-700 hover:border-amber-400';
    ['monthly', 'yearly'].forEach(k => {
        const el = document.getElementById('plan-' + k);
        if (el) el.className = 'rounded-2xl border-2 p-4 text-center transition ' + (k === plan ? on : off);
    });
    const txt = document.getElementById('premium-confirm-text');
    if (txt) txt.textContent = `Obunani tasdiqlash (${PRO_PLANS[plan].price.toLocaleString('en-US')} UZS)`;
}

// PREMIUM MODAL
function openPremiumModal(plan) {
    if (!currentUser) {
        openAuthModal();
        return;
    }
    // PRO allaqachon faol bo'lsa, qayta sotib olishga ruxsat yo'q
    if (isProActive(currentUser)) {
        navigateTo('pricing');
        return;
    }
    selectProPlan(plan && PRO_PLANS[plan] ? plan : selectedProPlan);
    const st = document.getElementById('premium-current-status');
    if (st) {
        const info = proStatusText(currentUser);
        st.textContent = info ? info + '. Yangi obuna muddatni uzaytiradi.' : '';
        st.classList.toggle('hidden', !info);
    }
    document.getElementById('premium-modal').classList.remove('hidden');
}

function closePremiumModal() {
    document.getElementById('premium-modal').classList.add('hidden');
}

function processPremiumCheckout() {
    if (!currentUser) return;
    if (isProActive(currentUser)) { closePremiumModal(); navigateTo('pricing'); return; }
    const plan = PRO_PLANS[selectedProPlan];
    const now = new Date();
    // Faol PRO bo'lsa, muddat joriy tugash sanasidan uzayadi
    const base = (isProActive(currentUser) && currentUser.proUntil) ? new Date(currentUser.proUntil) : now;
    const until = addMonths(base, plan.months);
    currentUser.isPro = true;
    currentUser.proPlan = selectedProPlan;
    currentUser.proUntil = until.toISOString();
    persistCurrentUser();
    registerUserInRegistry(currentUser, null, true);
    updateHeaderAuthUI();
    closePremiumModal();
    alert(`Tabriklaymiz! PRO (${plan.label}) faollashtirildi. Amal qilish muddati: ${fmtDate(until)} gacha.`);
    navigateTo('pricing');
}
