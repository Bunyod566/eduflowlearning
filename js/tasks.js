// EduFlow: Uyga vazifalar (tasks.html, homework.html), kod muharriri

// ===== UYGA VAZIFALAR: sahifalar, test, kod muharriri =====
// Saqlanadi: localStorage 'eduflow_hw_<email>' = { [kursId]: { quiz: {best, passed, at}, done: {i: vaqt}, code: {i: matn} } }
function hwKey() { return 'eduflow_hw_' + currentUser.email.trim().toLowerCase(); }
function hwAll() { try { return JSON.parse(localStorage.getItem(hwKey())) || {}; } catch (e) { return {}; } }
function hwGet(id) { const a = hwAll(); return a[id] || { quiz: null, done: {}, code: {} }; }
function hwSet(id, d) { const a = hwAll(); a[id] = d; try { localStorage.setItem(hwKey(), JSON.stringify(a)); } catch (e) { } }
function hwShuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const hwCard = 'bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700';

// --- Ro'yxat: sotib olingan kurslar ---
function renderTasks(container) {
    hwStopEditor();
    if (!currentUser) {
        container.innerHTML = `<div class="text-center py-20"><i class="fa-solid fa-user-lock text-5xl text-blue-600 mb-4"></i>
            <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Uyga vazifalarni ko'rish uchun tizimga kiring</h2>
            <button onclick="openAuthModal()" class="mt-4 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl">Kirish</button></div>`;
        return;
    }
    const purchases = getPurchases().filter(p => coursesList.some(c => c.id === p.id));
    const head = `<h1 class="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><i class="fa-solid fa-house-laptop text-blue-600"></i> <span>Uyga vazifalar</span></h1>
        <p class="text-gray-500 dark:text-gray-400">Har bir kurs bo'yicha avval test, keyin vazifalar. Dasturlash kurslarida vazifalar kod muharririda bajariladi.</p>`;
    if (!purchases.length) {
        container.innerHTML = `<div class="py-12 max-w-4xl mx-auto space-y-6">${head}
            <div class="${hwCard} p-10 text-center"><i class="fa-solid fa-clipboard-list text-5xl text-gray-300 dark:text-gray-600 mb-4"></i>
            <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-1">Hozircha uyga vazifa yo'q</h3>
            <p class="text-sm text-gray-500 mb-5">Kursni sotib olganingizdan keyin uning testi va vazifalari shu yerda chiqadi.</p>
            <button onclick="navigateTo('catalog')" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl">Kurslar katalogi</button></div></div>`;
        return;
    }
    const cards = purchases.slice().reverse().map(p => {
        const c = coursesList.find(x => x.id === p.id), topic = hwTopic(c), lang = hwLang(topic), st = hwGet(c.id), tasks = hwTasks(c);
        const done = tasks.filter((_, i) => st.done[i]).length, passed = st.quiz && st.quiz.passed;
        const step = (n, label, ok, sub, active) => `<div class="flex items-center gap-3 flex-1 min-w-[12rem] p-3 rounded-xl ${active ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-gray-700/40'}">
            <span class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${ok ? 'bg-green-500 text-white' : active ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-300'}">${ok ? '<i class="fa-solid fa-check"></i>' : n}</span>
            <div class="min-w-0"><div class="font-semibold text-sm text-gray-900 dark:text-white">${label}</div><div class="text-xs text-gray-500 dark:text-gray-400">${sub}</div></div></div>`;
        const quizSub = passed ? `<span>${st.quiz.best}/8</span> · <span>o'tildi</span>` : st.quiz ? `<span>eng yaxshi natija:</span> <span>${st.quiz.best}/8</span>` : `<span>8 ta savol</span>`;
        const btn = !passed ? ['Testni boshlash', 'fa-circle-question'] : done < tasks.length ? ['Vazifalarni davom ettirish', 'fa-play'] : ["Ko'rib chiqish", 'fa-eye'];
        return `<div class="${hwCard} p-6 space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div class="min-w-0"><h3 translate="no" class="text-lg font-bold text-gray-900 dark:text-white">${escapeHtml(c.title)}</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5"><span translate="no">${escapeHtml(HW_TOPIC_NAME[topic])}</span>${lang ? ` · <span>kod muharriri</span> <span translate="no">(${HW_LANG_NAME[lang]})</span>` : ''}</p></div>
                <span class="text-xs font-bold px-3 py-1 rounded-full ${done === tasks.length ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' : 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'}"><span>${done}/${tasks.length}</span> <span>vazifa</span></span>
            </div>
            <div class="flex flex-wrap gap-3">${step(1, 'Test', passed, quizSub, !passed)}${step(2, 'Vazifalar', done === tasks.length, `<span>${done}/${tasks.length}</span> <span>bajarildi</span>${passed ? '' : ' · <span>test topshirilgach ochiladi</span>'}`, passed && done < tasks.length)}</div>
            <a href="homework.html?id=${c.id}" class="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"><i class="fa-solid ${btn[1]}"></i><span>${btn[0]}</span></a>
        </div>`;
    }).join('');
    container.innerHTML = `<div class="py-12 max-w-4xl mx-auto space-y-6">${head}${cards}</div>`;
}

// --- Bitta kurs: test yoki vazifalar ---
let hwQuizState = null; // { id, qs: [{q, opts:[{t, ok}]}], ans: {}, result }
let hwLastArg = '';
function renderHomework(container, arg) {
    hwStopEditor();
    if (typeof arg === 'string' && arg) hwLastArg = arg; else arg = hwLastArg;
    const parts = String(arg || '').split('/'), id = parseInt(parts[0], 10), ti = parts[1] !== undefined && parts[1] !== '' ? parseInt(parts[1], 10) : null;
    const course = coursesList.find(c => c.id === id);
    if (!currentUser) { renderTasks(container); return; }
    if (!course) { if (id >= TC_MIN_ID && !tcLoaded) { container.innerHTML = `<p class="py-20 text-center text-gray-500">Yuklanmoqda...</p>`; return; } renderNotFound(container, '/homework/' + (arg || '')); return; }
    if (!isPurchased(id)) {
        container.innerHTML = `<div class="py-16 max-w-xl mx-auto text-center"><i class="fa-solid fa-lock text-5xl text-gray-300 dark:text-gray-600 mb-4"></i>
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">Bu kursning uyga vazifalari yopiq</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-2">Uyga vazifalar kursni sotib olgandan keyin ochiladi.</p>
            <button onclick="navigateTo('details', ${id})" class="mt-5 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl">Kursni ko'rish</button></div>`;
        return;
    }
    const st = hwGet(id), passed = st.quiz && st.quiz.passed, tasks = hwTasks(course);
    if (ti !== null && passed && tasks[ti] && tasks[ti].kind === 'code') { renderCodeTask(container, course, ti); return; }
    const back = `<a href="tasks.html" class="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"><i class="fa-solid fa-arrow-left mr-1"></i><span>Uyga vazifalar</span></a>`;
    const title = `<h1 translate="no" class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-3">${escapeHtml(course.title)}</h1>`;
    container.innerHTML = `<div class="py-10 max-w-3xl mx-auto">${back}${title}<div id="hw-body" class="mt-6"></div></div>`;
    if (!passed) hwRenderQuiz(course); else hwRenderTaskList(course);
}

// --- Test ---
function hwNewQuiz(course) {
    const qs = hwShuffle(HW_QUIZ[hwTopic(course)]).map(([q, opts, ok]) => ({ q, opts: hwShuffle(opts.map((t, i) => ({ t, ok: i === ok }))) }));
    hwQuizState = { id: course.id, qs, ans: {}, result: null };
}
function hwRenderQuiz(course) {
    if (!hwQuizState || hwQuizState.id !== course.id) hwNewQuiz(course);
    const S = hwQuizState, body = document.getElementById('hw-body'); if (!body) return;
    const r = S.result;
    const qhtml = S.qs.map((q, qi) => `<fieldset class="${hwCard} p-5">
        <legend class="sr-only">${qi + 1}</legend>
        <div class="font-semibold text-gray-900 dark:text-white mb-3"><span class="text-blue-600 dark:text-blue-400 mr-1">${qi + 1}.</span><span translate="no">${escapeHtml(q.q)}</span></div>
        <div class="grid sm:grid-cols-2 gap-2">${q.opts.map((o, oi) => {
            const sel = S.ans[qi] === oi;
            let cls = sel ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-gray-200 dark:border-gray-700 hover:border-blue-400';
            if (r) cls = o.ok ? 'border-green-500 bg-green-50 dark:bg-green-900/30' : sel ? 'border-red-500 bg-red-50 dark:bg-red-900/30' : 'border-gray-200 dark:border-gray-700 opacity-70';
            return `<label class="flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${cls} ${r ? '' : 'cursor-pointer'} transition">
                <input type="radio" name="hwq${qi}" ${sel ? 'checked' : ''} ${r ? 'disabled' : ''} onchange="hwAnswer(${qi}, ${oi})" class="w-4 h-4 accent-blue-600">
                <span translate="no" class="text-sm text-gray-800 dark:text-gray-200">${escapeHtml(o.t)}</span>
                ${r && o.ok ? '<i class="fa-solid fa-check text-green-600 ml-auto"></i>' : r && sel ? '<i class="fa-solid fa-xmark text-red-600 ml-auto"></i>' : ''}</label>`;
        }).join('')}</div></fieldset>`).join('');
    const answered = Object.keys(S.ans).length;
    let top = `<div class="${hwCard} p-5 mb-5 flex flex-wrap items-center gap-4">
        <span class="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-circle-question text-xl"></i></span>
        <div class="flex-1 min-w-[12rem]"><div class="font-bold text-gray-900 dark:text-white"><span>1-qadam: test</span> · <span translate="no">${escapeHtml(HW_TOPIC_NAME[hwTopic(course)])}</span></div>
        <div class="text-sm text-gray-500 dark:text-gray-400"><span>8 ta savol. Vazifalar ochilishi uchun kamida</span> <b>${HW_PASS}</b> <span>ta to'g'ri javob kerak.</span></div></div></div>`;
    if (r) {
        const ok = r.score >= HW_PASS;
        top = `<div class="rounded-2xl p-5 mb-5 border-2 ${ok ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-red-400 bg-red-50 dark:bg-red-900/20'}" role="status">
            <div class="text-2xl font-black text-gray-900 dark:text-white"><span>${r.score}/8</span></div>
            <p class="mt-1 text-gray-700 dark:text-gray-200">${ok ? "Tabriklaymiz, testdan o'tdingiz! Endi vazifalar ochildi." : `Testdan o'tish uchun kamida ${HW_PASS} ta to'g'ri javob kerak. Xatolaringizni ko'rib chiqing va qayta urinib ko'ring.`}</p>
            <div class="flex flex-wrap gap-2 mt-4">${ok
                ? `<button onclick="hwGoTasks(${course.id})" class="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl"><i class="fa-solid fa-arrow-right mr-1"></i><span>Vazifalarga o'tish</span></button>`
                : `<button onclick="hwRetry(${course.id})" class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"><i class="fa-solid fa-rotate-right mr-1"></i><span>Qayta urinish</span></button>`}</div></div>`;
    }
    body.innerHTML = top + `<div class="space-y-4">${qhtml}</div>` + (r ? '' : `<div class="mt-6 flex flex-wrap items-center gap-3">
        <button onclick="hwSubmitQuiz(${course.id})" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl disabled:opacity-50" ${answered < S.qs.length ? 'disabled' : ''}>Testni yakunlash</button>
        <span class="text-sm text-gray-500 dark:text-gray-400"><span>Javob berildi:</span> <b>${answered}/${S.qs.length}</b></span></div>`);
    if (window.applyI18nAll) window.applyI18nAll();
}
function hwAnswer(qi, oi) {
    if (!hwQuizState || hwQuizState.result) return;
    hwQuizState.ans[qi] = oi;
    const y = window.scrollY, c = coursesList.find(x => x.id === hwQuizState.id);
    hwRenderQuiz(c); window.scrollTo(0, y);
}
function hwSubmitQuiz(id) {
    const S = hwQuizState; if (!S || S.id !== id || S.result) return;
    if (Object.keys(S.ans).length < S.qs.length) return;
    const score = S.qs.filter((q, qi) => q.opts[S.ans[qi]] && q.opts[S.ans[qi]].ok).length;
    S.result = { score };
    const st = hwGet(id), best = Math.max(score, (st.quiz && st.quiz.best) || 0);
    st.quiz = { best, passed: (st.quiz && st.quiz.passed) || score >= HW_PASS, at: new Date().toISOString() };
    hwSet(id, st);
    hwRenderQuiz(coursesList.find(x => x.id === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
function hwRetry(id) { hwQuizState = null; hwRenderQuiz(coursesList.find(x => x.id === id)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function hwGoTasks(id) { hwQuizState = null; navigateTo('homework', String(id)); }

// --- Vazifalar ro'yxati ---
function hwRenderTaskList(course) {
    const body = document.getElementById('hw-body'); if (!body) return;
    const st = hwGet(course.id), tasks = hwTasks(course), lang = hwLang(hwTopic(course));
    const done = tasks.filter((_, i) => st.done[i]).length;
    const intro = `<div class="${hwCard} p-5 mb-5 flex flex-wrap items-center gap-4">
        <span class="w-11 h-11 rounded-xl bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 flex items-center justify-center shrink-0"><i class="fa-solid ${lang ? 'fa-code' : 'fa-list-check'} text-xl"></i></span>
        <div class="flex-1 min-w-[12rem]"><div class="font-bold text-gray-900 dark:text-white">2-qadam: vazifalar</div>
        <div class="text-sm text-gray-500 dark:text-gray-400"><span>Test natijasi:</span> <b>${st.quiz.best}/8</b> · <span>${done}/${tasks.length}</span> <span>bajarildi</span></div></div>
        <button onclick="hwRetry(${course.id})" class="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">Testni qayta yechish</button></div>
        ${lang ? `<p class="text-sm text-gray-500 dark:text-gray-400 mb-4"><span>Har bir vazifani kod muharririda yozing va "Tekshirish" tugmasini bosing: kod barcha sinovlardan o'tsa, vazifa bajarilgan hisoblanadi.</span>${hwTopic(course) === 'flutter' ? ` <span>Dart brauzerda ishlamaydi, shuning uchun bu kursda kod vazifalari unga yaqin JavaScript tilida.</span>` : ''}</p>` : ''}`;
    const rows = tasks.map((t, i) => {
        const isDone = !!st.done[i];
        const action = t.kind === 'code'
            ? `<a href="homework.html?id=${course.id}&task=${i}" class="px-4 py-2 text-sm font-bold rounded-xl ${isDone ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200' : 'bg-blue-600 hover:bg-blue-700 text-white'}"><i class="fa-solid ${isDone ? 'fa-eye' : 'fa-code'} mr-1"></i><span>${isDone ? "Kodni ko'rish" : 'Kod yozish'}</span></a>`
            : `<button onclick="hwToggleWritten(${course.id}, ${i})" class="px-4 py-2 text-sm font-bold rounded-xl border ${isDone ? 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200' : 'border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white'}">${isDone ? 'Bekor qilish' : 'Bajarildi deb belgilash'}</button>`;
        return `<div class="${hwCard} p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <span class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${isDone ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}">${isDone ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
            <div class="flex-1 min-w-0"><h4 class="font-bold text-gray-900 dark:text-white"><span translate="no">${escapeHtml(t.title)}</span></h4>
            <p translate="no" class="text-sm text-gray-600 dark:text-gray-300 mt-0.5">${escapeHtml(t.desc)}</p></div>
            <div class="shrink-0">${action}</div></div>`;
    }).join('');
    body.innerHTML = intro + `<div class="space-y-3">${rows}</div>` + (done === tasks.length ? `<div class="mt-6 rounded-2xl p-5 border-2 border-green-500 bg-green-50 dark:bg-green-900/20 text-gray-800 dark:text-gray-100"><i class="fa-solid fa-trophy text-amber-500 mr-2"></i><span>Barcha vazifalar bajarildi. Zo'r!</span></div>` : '');
    if (window.applyI18nAll) window.applyI18nAll();
}
function hwToggleWritten(id, i) {
    const st = hwGet(id); if (st.done[i]) delete st.done[i]; else st.done[i] = new Date().toISOString();
    hwSet(id, st); hwRenderTaskList(coursesList.find(x => x.id === id));
}

// --- Kod muharriri (VS Code muharriri: Monaco; yuklanmasa oddiy maydon) ---
const MONACO_BASE = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min';
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
let hwEd = null, hwEdCtx = null, monacoPromise = null, hwSaveT = null;
function hwLoadMonaco() {
    if (window.monaco) return Promise.resolve(window.monaco);
    if (monacoPromise) return monacoPromise;
    monacoPromise = new Promise((res, rej) => {
        const t = setTimeout(() => rej(new Error('timeout')), 15000);
        const s = document.createElement('script'); s.src = MONACO_BASE + '/vs/loader.js';
        s.onerror = () => { clearTimeout(t); rej(new Error('load')); };
        s.onload = () => {
            try {
                window.MonacoEnvironment = { getWorkerUrl: () => 'data:text/javascript;charset=utf-8,' + encodeURIComponent(`self.MonacoEnvironment={baseUrl:'${MONACO_BASE}/'};importScripts('${MONACO_BASE}/vs/base/worker/workerMain.js');`) };
                window.require.config({ paths: { vs: MONACO_BASE + '/vs' } });
                window.require(['vs/editor/editor.main'], () => { clearTimeout(t); res(window.monaco); }, e => { clearTimeout(t); rej(e); });
            } catch (e) { clearTimeout(t); rej(e); }
        };
        document.head.appendChild(s);
    });
    monacoPromise.catch(() => { monacoPromise = null; });
    return monacoPromise;
}
function hwStopEditor() {
    hwCloseTaskModal();
    if (hwEd && hwEd.dispose) { try { hwEd.dispose(); } catch (e) { } }
    hwEd = null; hwEdCtx = null;
}
function hwGetCode() { return hwEd ? hwEd.getValue() : ''; }
function renderCodeTask(container, course, i) {
    const tasks = hwTasks(course), t = tasks[i], st = hwGet(course.id), lang = t.lang;
    const file = { python: 'main.py', javascript: 'main.js', html: 'index.html', css: 'style.css' }[lang], web = hwIsWeb(lang);
    const icon = { python: ['fa-python', '#4b8bbe'], javascript: ['fa-js', '#f0db4f'], html: ['fa-html5', '#e34c26'], css: ['fa-css3-alt', '#2965f1'] }[lang];
    const code = st.code[i] !== undefined ? st.code[i] : t.starter;
    const prev = i > 0 ? pageUrl('homework', `${course.id}/${i - 1}`) : '', next = i < tasks.length - 1 ? pageUrl('homework', `${course.id}/${i + 1}`) : '';
    container.innerHTML = `<div class="py-6">
        <div class="flex flex-wrap items-center gap-3 mb-4">
            <a href="homework.html?id=${course.id}" class="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"><i class="fa-solid fa-arrow-left mr-1"></i><span>Vazifalar</span></a>
            <span translate="no" class="text-sm text-gray-500 dark:text-gray-400 truncate">${escapeHtml(course.title)}</span>
            <span class="ml-auto flex gap-2">${prev ? `<a href="${prev}" class="px-3 py-1.5 text-sm rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200" aria-label="Oldingi vazifa"><i class="fa-solid fa-chevron-left"></i></a>` : ''}
            <span class="px-3 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200"><span>${i + 1}/${tasks.length}</span></span>
            ${next ? `<a href="${next}" class="px-3 py-1.5 text-sm rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200" aria-label="Keyingi vazifa"><i class="fa-solid fa-chevron-right"></i></a>` : ''}</span>
        </div>
        <div class="hw-vscode rounded-xl overflow-hidden border border-[#3c3c3c] shadow-2xl" style="background:#1e1e1e;color:#cccccc">
            <div class="flex items-center gap-2 px-3 h-9 text-xs" style="background:#323233;color:#cccccc">
                <span class="flex gap-1.5"><span class="w-3 h-3 rounded-full" style="background:#ff5f57"></span><span class="w-3 h-3 rounded-full" style="background:#febc2e"></span><span class="w-3 h-3 rounded-full" style="background:#28c840"></span></span>
                <span translate="no" class="flex-1 text-center truncate">${file} — EduFlow Code</span>
            </div>
            <div class="grid lg:grid-cols-[20rem_1fr]">
                <aside class="p-4 text-sm space-y-3 lg:border-r border-[#3c3c3c]" style="background:#252526">
                    <div class="flex items-center gap-2"><div class="text-[11px] font-bold tracking-wide" style="color:#bbbbbb"><span>VAZIFA</span> ${i + 1}</div>
                    <button onclick="hwShowTaskModal()" class="ml-auto text-xs font-semibold hover:underline" style="color:#4fc1ff"><i class="fa-solid fa-circle-info mr-1"></i><span>Vazifani ko'rish</span></button></div>
                    <h2 translate="no" class="text-base font-bold text-white">${escapeHtml(t.title)}</h2>
                    <p translate="no" class="leading-relaxed" style="color:#cccccc">${escapeHtml(t.desc)}</p>
                    ${t.html ? `<div><div class="text-[11px] font-bold tracking-wide mb-1" style="color:#bbbbbb"><span translate="no">index.html</span> · <span>SAHIFA KODI (O'ZGARMAYDI)</span></div><pre translate="no" class="text-xs p-3 rounded-md whitespace-pre-wrap" style="background:#1e1e1e;color:#ce9178">${escapeHtml(t.html)}</pre></div>` : ''}
                    <div><div class="text-[11px] font-bold tracking-wide mb-1" style="color:#bbbbbb">MISOL</div><pre translate="no" class="text-xs p-3 rounded-md whitespace-pre-wrap" style="background:#1e1e1e;color:#9cdcfe">${escapeHtml(t.example)}</pre></div>
                    <div id="hw-status" class="text-sm">${st.done[i] ? '<span class="font-semibold" style="color:#89d185"><i class="fa-solid fa-circle-check mr-1"></i><span>Bajarildi</span></span>' : ''}</div>
                </aside>
                <section class="min-w-0 flex flex-col">
                    <div class="flex items-center h-9 text-xs" style="background:#2d2d2d">
                        <span class="flex items-center gap-2 px-4 h-full border-t-2" style="background:#1e1e1e;border-color:#0078d4;color:#ffffff"><i class="fa-brands ${icon[0]}" style="color:${icon[1]}"></i><span translate="no">${file}</span></span>
                        <span class="ml-auto flex items-center gap-1 pr-2">
                            <button id="hw-run" onclick="hwRun('run')" class="px-3 py-1 rounded text-xs font-semibold hover:bg-[#3c3c3c]" style="color:#cccccc"><i class="fa-solid fa-play mr-1" style="color:#89d185"></i><span>Ishga tushirish</span></button>
                            <button id="hw-check" onclick="hwRun('check')" class="px-3 py-1 rounded text-xs font-bold text-white" style="background:#0e639c"><i class="fa-solid fa-check mr-1"></i><span>Tekshirish</span></button>
                        </span>
                    </div>
                    ${web ? `<div class="grid xl:grid-cols-2">
                        <div id="hw-editor" class="relative" style="height:380px"></div>
                        <div class="flex flex-col border-t xl:border-t-0 xl:border-l border-[#3c3c3c]" style="height:380px">
                            <div class="flex items-center gap-2 px-3 h-8 text-[11px] font-bold tracking-wide shrink-0" style="background:#252526;color:#bbbbbb"><i class="fa-solid fa-globe"></i><span>KO'RINISH</span></div>
                            <iframe id="hw-preview" title="Ko'rinish" sandbox="allow-same-origin" class="flex-1 w-full" style="border:0;background:#fff"></iframe>
                        </div></div>` : `<div id="hw-editor" class="relative" style="height:380px"></div>`}
                    <div class="border-t border-[#3c3c3c]">
                        <div class="flex items-center gap-4 px-4 h-8 text-[11px] font-bold tracking-wide" style="color:#e7e7e7"><span class="border-b border-[#e7e7e7] pb-1">TERMINAL</span><button onclick="hwClearTerm()" class="ml-auto font-normal hover:text-white" style="color:#bbbbbb" aria-label="Tozalash"><i class="fa-solid fa-ban"></i></button></div>
                        <pre id="hw-term" translate="no" class="px-4 pb-3 text-xs overflow-auto whitespace-pre-wrap" style="height:170px;font-family:Consolas,'Courier New',monospace;color:#cccccc"></pre>
                    </div>
                </section>
            </div>
            <div class="flex items-center gap-4 px-3 h-6 text-[11px] text-white" style="background:#007acc">
                <span><i class="fa-solid fa-code-branch mr-1"></i>main</span>
                <span id="hw-pos" class="ml-auto"></span><span>UTF-8</span><span translate="no">${lang === 'python' ? 'Python 3' : HW_LANG_NAME[lang]}</span>
            </div>
        </div>
    </div>`;
    hwEdCtx = { id: course.id, i, lang, t };
    // Vazifa endi boshlanayotgan bo'lsa (hali kod yozilmagan va bajarilmagan), shartini oynada ko'rsatamiz
    if (!st.done[i] && st.code[i] === undefined) hwShowTaskModal();
    hwTerm(web ? "Ko'rinish yozganingiz sari yangilanadi. Tayyor bo'lsa, \"Tekshirish\" tugmasini bosing." : lang === 'python' ? "Python brauzerning o'zida ishlaydi. Birinchi ishga tushirishda u bir necha soniya yuklanadi." : "Kod brauzerning o'zida ishlaydi.", 'info');
    if (web) hwPreview();
    const el = document.getElementById('hw-editor');
    const fallback = () => {
        if (!document.getElementById('hw-editor') || hwEdCtx === null || hwEdCtx.id !== course.id || hwEdCtx.i !== i) return;
        el.innerHTML = `<textarea id="hw-ta" spellcheck="false" translate="no" class="absolute inset-0 w-full h-full p-4 outline-none resize-none" style="background:#1e1e1e;color:#d4d4d4;font:14px/1.5 Consolas,'Courier New',monospace;tab-size:4"></textarea>`;
        const ta = document.getElementById('hw-ta'); ta.value = code;
        ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText(lang === 'python' ? '    ' : '  ', s, ta.selectionEnd, 'end'); } });
        ta.addEventListener('input', hwSaveDraft);
        hwEd = { getValue: () => ta.value, dispose() { } };
    };
    el.innerHTML = `<div class="absolute inset-0 flex items-center justify-center text-xs" style="color:#858585"><i class="fa-solid fa-spinner fa-spin mr-2"></i><span>Muharrir yuklanmoqda...</span></div>`;
    hwEd = { getValue: () => code, dispose() { } };
    hwLoadMonaco().then(monaco => {
        if (!hwEdCtx || hwEdCtx.id !== course.id || hwEdCtx.i !== i || !document.getElementById('hw-editor')) return;
        el.innerHTML = '';
        const ed = monaco.editor.create(el, { value: code, language: lang, theme: 'vs-dark', fontSize: 14, minimap: { enabled: false }, automaticLayout: true, scrollBeyondLastLine: false, tabSize: lang === 'python' ? 4 : 2, insertSpaces: true });
        ed.onDidChangeModelContent(hwSaveDraft);
        const pos = () => { const p = ed.getPosition(); const s = document.getElementById('hw-pos'); if (s && p) s.textContent = 'Ln ' + p.lineNumber + ', Col ' + p.column; };
        ed.onDidChangeCursorPosition(pos); pos();
        ed.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => hwRun('run'));
        hwEd = ed;
    }).catch(fallback);
    if (window.applyI18nAll) window.applyI18nAll();
}
// --- "Sening vazifang" oynasi: kod vazifasini boshlaganda vazifa sharti ---
function hwShowTaskModal() {
    if (!hwEdCtx) return;
    hwCloseTaskModal();
    const { t, i, lang } = hwEdCtx, web = hwIsWeb(lang);
    const steps = [
        web ? "Kodni muharrirda yozing: o'ng tomondagi \"Ko'rinish\" oynasida natija darhol chiqadi." : "Kodni muharrirda yozing va \"Ishga tushirish\" tugmasi bilan sinab ko'ring.",
        "Tayyor bo'lsa, \"Tekshirish\" tugmasini bosing.",
        "Kod barcha sinovlardan o'tsa, vazifa bajarilgan hisoblanadi.",
    ];
    const m = document.createElement('div');
    m.id = 'hw-task-modal';
    m.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'hw-task-modal-title');
    m.innerHTML = `<div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div class="px-6 pt-6 pb-4 border-b border-gray-100 dark:border-gray-700 flex items-center gap-3">
            <span class="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-code text-xl"></i></span>
            <div class="min-w-0"><h2 id="hw-task-modal-title" class="text-2xl font-black text-gray-900 dark:text-white">Sening vazifang</h2>
            <div class="text-sm text-gray-500 dark:text-gray-400"><span>Vazifa</span> ${i + 1}: <span translate="no">${escapeHtml(t.title)}</span></div></div>
            <button onclick="hwCloseTaskModal()" class="ml-auto self-start text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Yopish"><i class="fa-solid fa-xmark text-xl"></i></button>
        </div>
        <div class="px-6 py-5 space-y-4">
            <div><div class="text-xs font-bold tracking-wide text-gray-500 dark:text-gray-400 mb-1">NIMA QILISH KERAK</div>
            <p translate="no" class="text-gray-800 dark:text-gray-100 leading-relaxed">${escapeHtml(t.desc)}</p></div>
            ${t.example ? `<div><div class="text-xs font-bold tracking-wide text-gray-500 dark:text-gray-400 mb-1">MISOL</div>
            <pre translate="no" class="text-sm p-3 rounded-lg whitespace-pre-wrap bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700" style="font-family:Consolas,'Courier New',monospace">${escapeHtml(t.example)}</pre></div>` : ''}
            <div><div class="text-xs font-bold tracking-wide text-gray-500 dark:text-gray-400 mb-2">QANDAY BAJARILADI</div>
            <ol class="space-y-2">${steps.map((s, k) => `<li class="flex gap-3 text-sm text-gray-700 dark:text-gray-200"><span class="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">${k + 1}</span><span>${s}</span></li>`).join('')}</ol></div>
        </div>
        <div class="px-6 pb-6"><button id="hw-task-modal-start" onclick="hwCloseTaskModal()" class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"><i class="fa-solid fa-play mr-1"></i><span>Vazifani boshlash</span></button></div>
    </div>`;
    m.addEventListener('mousedown', e => { if (e.target === m) hwCloseTaskModal(); });
    document.addEventListener('keydown', hwTaskModalKey);
    document.body.appendChild(m);
    if (window.applyI18nAll) window.applyI18nAll();
    const b = document.getElementById('hw-task-modal-start'); if (b) b.focus();
}
function hwTaskModalKey(e) { if (e.key === 'Escape') hwCloseTaskModal(); }
function hwCloseTaskModal() {
    const m = document.getElementById('hw-task-modal');
    document.removeEventListener('keydown', hwTaskModalKey);
    if (!m) return;
    m.remove();
    if (hwEd && hwEd.focus) { try { hwEd.focus(); } catch (e) { } }
}

function hwSaveDraft() {
    clearTimeout(hwSaveT);
    hwSaveT = setTimeout(() => { if (!hwEdCtx) return; const st = hwGet(hwEdCtx.id); st.code[hwEdCtx.i] = hwGetCode(); hwSet(hwEdCtx.id, st); if (hwIsWeb(hwEdCtx.lang)) hwPreview(); }, 400);
}
function hwTerm(text, kind) {
    const t = document.getElementById('hw-term'); if (!t) return;
    const color = { ok: '#89d185', err: '#f48771', info: '#858585', head: '#4fc1ff' }[kind] || '#cccccc';
    const line = document.createElement('div'); line.style.color = color; line.textContent = text;
    t.appendChild(line); t.scrollTop = t.scrollHeight;
}
function hwClearTerm() { const t = document.getElementById('hw-term'); if (t) t.textContent = ''; }

// --- Kodni ishga tushirish: alohida Web Worker ichida (cheksiz tsikl sahifani qotirmasligi uchun) ---
const HW_JS_WORKER = `
const ser = v => { try { return typeof v === 'string' ? JSON.stringify(v) : v === undefined ? 'undefined' : JSON.stringify(v); } catch (e) { return String(v); } };
const fmt = v => typeof v === 'string' ? v : ser(v);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
self.onmessage = e => {
  const { code, fn, tests, mode } = e.data, logs = [];
  const con = { log: (...a) => logs.push(a.map(fmt).join(' ')), error: (...a) => logs.push(a.map(fmt).join(' ')), warn: (...a) => logs.push(a.map(fmt).join(' ')), info: (...a) => logs.push(a.map(fmt).join(' ')) };
  let f;
  try { f = new Function('console', code + '\\n;return (typeof ' + fn + ' !== "undefined") ? ' + fn + ' : undefined;')(con); }
  catch (err) { self.postMessage({ logs, error: String(err && err.name ? err.name + ': ' + err.message : err) }); return; }
  if (mode === 'run') { self.postMessage({ logs }); return; }
  if (typeof f !== 'function') { self.postMessage({ logs, error: fn + ' funksiyasi topilmadi' }); return; }
  const results = tests.map(([args, exp]) => {
    try { const got = f(...JSON.parse(JSON.stringify(args))); return { ok: eq(got, exp), got: ser(got) }; }
    catch (err) { return { ok: false, err: String(err && err.name ? err.name + ': ' + err.message : err) }; }
  });
  self.postMessage({ logs, results });
};`;
const HW_PY_WORKER = `
let ready;
try { importScripts('${PYODIDE_URL}'); ready = loadPyodide().then(py => { self.postMessage({ ready: true }); return py; }); }
catch (err) { ready = Promise.reject(err); }
ready.catch(() => self.postMessage({ loadError: true }));
self.onmessage = async e => {
  const { code, fn, tests, mode } = e.data, logs = [];
  let py;
  try { py = await ready; } catch (err) { self.postMessage({ logs, error: 'LOAD' }); return; }
  py.setStdout({ batched: s => logs.push(s) }); py.setStderr({ batched: s => logs.push(s) });
  const ns = py.globals.get('dict')();
  try { await py.runPythonAsync(code, { globals: ns }); }
  catch (err) { self.postMessage({ logs, error: String(err.message || err) }); ns.destroy(); return; }
  if (mode === 'run') { self.postMessage({ logs }); ns.destroy(); return; }
  ns.set('_EF_FN', fn); ns.set('_EF_TESTS', JSON.stringify(tests));
  try {
    const out = await py.runPythonAsync(\`
import json as _j
_f = globals().get(_EF_FN)
_r = []
if not callable(_f):
    _r = None
else:
    for _a, _e in _j.loads(_EF_TESTS):
        try:
            _g = _f(*_a)
            _r.append({"ok": _g == _e and type(_g) == type(_e) or (type(_e) in (int, float) and type(_g) in (int, float) and _g == _e), "got": repr(_g)})
        except Exception as _x:
            _r.append({"ok": False, "err": type(_x).__name__ + ": " + str(_x)})
_j.dumps(_r)
\`, { globals: ns });
    const results = JSON.parse(out);
    if (results === null) self.postMessage({ logs, error: fn + ' funksiyasi topilmadi' });
    else self.postMessage({ logs, results });
  } catch (err) { self.postMessage({ logs, error: String(err.message || err) }); }
  ns.destroy();
};`;
const hwWorkers = {};
function hwWorker(lang) {
    if (hwWorkers[lang]) return hwWorkers[lang];
    const w = new Worker(URL.createObjectURL(new Blob([lang === 'python' ? HW_PY_WORKER : HW_JS_WORKER], { type: 'text/javascript' })));
    const rec = { w, ready: lang !== 'python', busy: false };
    w.addEventListener('message', e => { if (e.data && e.data.ready) rec.ready = true; });
    hwWorkers[lang] = rec; return rec;
}
function hwKillWorker(lang) { const r = hwWorkers[lang]; if (r) { try { r.w.terminate(); } catch (e) { } delete hwWorkers[lang]; } }
function hwPyError(msg) {
    // Python xatosidan faqat foydalanuvchi kodiga tegishli qismini ko'rsatish
    const lines = String(msg).split('\n');
    const i = lines.findIndex(l => l.includes('File "<exec>"'));
    return (i >= 0 ? lines.slice(i) : lines.slice(-3)).join('\n').trim();
}
// --- HTML/CSS: natija iframe'da ko'rinadi, tekshiruv sahifaning o'zini o'qiydi (skriptlar ishlamaydi) ---
function hwPreviewDoc(ctx, code) {
    if (ctx.lang !== 'css') return code;
    return '<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8"><style>\n' + code.replace(/<\/style/gi, '<\\/style') + '\n</style></head><body>\n' + ctx.t.html + '\n</body></html>';
}
function hwPreview(cb) {
    const f = document.getElementById('hw-preview'), ctx = hwEdCtx; if (!f || !ctx) return;
    let fired = false;
    const go = () => { if (fired) return; fired = true; if (cb && hwEdCtx === ctx) cb(f); };
    f.onload = go;
    if (cb) setTimeout(go, 3000);
    f.srcdoc = hwPreviewDoc(ctx, hwGetCode());
}
function hwRunWeb(mode) {
    const ctx = hwEdCtx, code = hwGetCode(), file = ctx.lang === 'css' ? 'style.css' : 'index.html';
    hwClearTerm();
    hwTerm('$ ' + (mode === 'check' ? 'tekshiruv ' : 'live-preview ') + file, 'head');
    hwPreview(f => {
        if (mode !== 'check') { hwTerm("Ko'rinish yangilandi.", 'ok'); return; }
        const d = f.contentDocument;
        if (!d || !d.body) { hwTerm("Sahifani o'qib bo'lmadi. Qayta urinib ko'ring.", 'err'); return; }
        const view = d.defaultView || window;
        const s = sel => { const el = d.querySelector(sel); return el ? view.getComputedStyle(el) : {}; };
        hwTerm('— Sinovlar —', 'head');
        const R = ctx.t.checks.map(([label, fn]) => { let ok = false; try { ok = !!fn(d, s); } catch (e) { } hwTerm((ok ? '✓ ' : '✗ ') + label, ok ? 'ok' : 'err'); return ok; });
        hwFinishCheck(ctx, code, R.filter(Boolean).length, R.length);
    });
}
function hwFinishCheck(ctx, code, okCount, total) {
    const st = hwGet(ctx.id); st.code[ctx.i] = code;
    if (okCount === total) {
        if (!st.done[ctx.i]) st.done[ctx.i] = new Date().toISOString();
        hwTerm(`Barcha ${total} ta sinovdan o'tdi! Vazifa bajarildi.`, 'ok');
        const s = document.getElementById('hw-status'); if (s) s.innerHTML = '<span class="font-semibold" style="color:#89d185"><i class="fa-solid fa-circle-check mr-1"></i><span>Bajarildi</span></span>';
    } else hwTerm(`${okCount}/${total} ta sinovdan o'tdi. Kodni tuzatib, qayta tekshiring.`, 'err');
    hwSet(ctx.id, st);
    if (window.applyI18nAll) window.applyI18nAll();
}
function hwRun(mode) {
    if (!hwEdCtx) return;
    if (hwIsWeb(hwEdCtx.lang)) { hwRunWeb(mode); return; }
    const ctx = hwEdCtx, code = hwGetCode(), rec = hwWorker(ctx.lang);
    if (rec.busy) return;
    rec.busy = true;
    const runBtn = document.getElementById('hw-run'), chkBtn = document.getElementById('hw-check');
    [runBtn, chkBtn].forEach(b => b && (b.disabled = true, b.classList.add('opacity-60')));
    hwClearTerm();
    hwTerm((ctx.lang === 'python' ? '$ python main.py' : '$ node main.js') + (mode === 'check' ? '   # tekshiruv' : ''), 'head');
    if (!rec.ready) hwTerm("Python yuklanmoqda (faqat birinchi marta, internet tezligiga qarab 5-30 soniya)...", 'info');
    let timer = null, done = false;
    const startTimer = () => { clearTimeout(timer); timer = setTimeout(() => finish({ timeout: true }), ctx.lang === 'python' ? 10000 : 4000); };
    const onMsg = e => { if (e.data && e.data.ready) { startTimer(); return; } if (e.data && e.data.loadError) { finish({ error: 'LOAD' }); return; } finish(e.data); };
    const finish = res => {
        if (done) return; done = true; clearTimeout(timer); clearTimeout(loadTimer);
        rec.w.removeEventListener('message', onMsg); rec.busy = false;
        [runBtn, chkBtn].forEach(b => b && (b.disabled = false, b.classList.remove('opacity-60')));
        if (!hwEdCtx || hwEdCtx !== ctx) return;
        if (res.timeout) { hwKillWorker(ctx.lang); hwTerm("Vaqt tugadi: kod juda uzoq ishladi (cheksiz tsikl bo'lishi mumkin).", 'err'); return; }
        if (res.error === 'LOAD') { hwKillWorker(ctx.lang); hwTerm("Python yuklanmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.", 'err'); return; }
        (res.logs || []).forEach(l => hwTerm(l));
        if (res.error) { hwTerm(ctx.lang === 'python' ? hwPyError(res.error) : res.error, 'err'); if (mode === 'check') hwTerm("Tekshiruv o'tmadi: avval xatoni tuzating.", 'err'); return; }
        if (mode === 'run') { if (!(res.logs || []).length) hwTerm('(chiqish yo\'q)', 'info'); return; }
        const tests = ctx.t.tests, R = res.results || [];
        hwTerm('— Sinovlar —', 'head');
        R.forEach((r, k) => {
            const call = ctx.t.fn + '(' + tests[k][0].map(a => JSON.stringify(a)).join(', ') + ')';
            const exp = ctx.lang === 'python' ? hwPyRepr(tests[k][1]) : JSON.stringify(tests[k][1]);
            hwTerm((r.ok ? '✓ ' : '✗ ') + call + ' → ' + (r.err ? r.err : r.got) + (r.ok ? '' : '   (kutilgan: ' + exp + ')'), r.ok ? 'ok' : 'err');
        });
        hwFinishCheck(ctx, code, R.length === tests.length ? R.filter(r => r.ok).length : 0, tests.length);
    };
    rec.w.addEventListener('message', onMsg);
    // Python yuklanishi uzoq bo'lishi mumkin: yuklanish uchun alohida chegara (60 s)
    const loadTimer = !rec.ready ? setTimeout(() => finish({ error: 'LOAD' }), 60000) : null;
    if (rec.ready) startTimer();
    rec.w.postMessage({ code, fn: ctx.t.fn, tests: ctx.t.tests, mode });
}
function hwPyRepr(v) {
    if (v === true) return 'True'; if (v === false) return 'False'; if (v === null) return 'None';
    if (Array.isArray(v)) return '[' + v.map(hwPyRepr).join(', ') + ']';
    if (typeof v === 'string') return "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
    return String(v);
}
