// EduFlow: Profil (profile.html) va profilni tahrirlash oynasi

// PROFILE VIEW
function renderProfile(container) {
    if (!currentUser) {
        container.innerHTML = `
                    <div class="text-center py-20">
                        <i class="fa-solid fa-user-lock text-5xl text-blue-600 mb-4"></i>
                        <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Profilga kirish uchun tizimga kiring</h2>
                        <div class="flex flex-wrap justify-center gap-3 mt-4"><button onclick="openAuthModal()" class="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl">Kirish</button><button onclick="openAuthModal('register')" class="px-6 py-2.5 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 font-bold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition">Akkaunt yaratish</button></div>
                    </div>
                `;
        return;
    }

    const bookmarkedCourses = coursesList.filter(c => bookmarks.includes(c.id));

    container.innerHTML = `
                <div class="py-8 max-w-4xl mx-auto space-y-8">
                    <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                        <img src="${currentUser.avatar || 'https://picsum.photos/seed/user/100/100'}" class="w-24 h-24 rounded-full border-4 border-blue-500 object-cover">
                        <div class="space-y-2 text-center sm:text-left flex-1">
                            <div class="flex items-center justify-center sm:justify-start gap-2">
                                <h1 class="text-2xl font-bold text-gray-900 dark:text-white">${currentUser.name}</h1>
                                ${currentUser.isPro ? '<span class="bg-gradient-to-r from-amber-500 to-yellow-400 text-gray-950 font-black text-xs px-2 py-0.5 rounded-full"><i class="fa-solid fa-crown"></i> PRO</span>' : ''}
                            </div>
                            <p class="text-sm text-gray-500">${currentUser.email}</p>
                            ${proStatusText(currentUser) ? `<p class="text-xs font-semibold text-amber-500">${proStatusText(currentUser)}</p>` : ''}
                            <p class="text-xs text-gray-400">${currentUser.bio || 'EduFlow platformasi faol talabasi'}</p>
                        </div>
                        <div class="flex flex-col gap-2">
                            <button onclick="openEditNameModal()" class="px-4 py-2 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 font-semibold text-xs rounded-xl transition flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-user-pen"></i> Profilni Tahrirlash
                            </button>
                            <button onclick="logoutUser()" class="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-xs rounded-xl transition flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-right-from-bracket"></i> Chiqish
                            </button>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4"><i class="fa-solid fa-coins text-amber-500"></i> <span>Mening ballarim</span></h3>
                        <div id="my-points-body">${myPointsBodyHtml()}</div>
                    </div>

                    <div class="space-y-4">
                        <h3 class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <i class="fa-solid fa-bookmark text-blue-600"></i> Saqlangan Kurslar (${bookmarkedCourses.length})
                        </h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            ${bookmarkedCourses.length > 0
            ? bookmarkedCourses.map(c => renderCourseCard(c)).join('')
            : '<div class="col-span-full py-8 text-center text-gray-400 text-sm">Hozircha saqlangan kurslar mavjud emas.</div>'}
                        </div>
                    </div>

                    <div class="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-sm">
                        <h3 id="my-points-history-title" class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-2 scroll-mt-24"><i class="fa-solid fa-clock-rotate-left text-amber-500"></i> <span>Ball tarixi</span></h3>
                        <div id="my-points-history">${myPointsHistoryHtml()}</div>
                    </div>
                </div>
            `;
}

// EDIT PROFILE MODAL
function openEditNameModal() {
    if (!currentUser) return;
    document.getElementById('edit-name-input').value = currentUser.name || '';
    document.getElementById('edit-email-input').value = currentUser.email || '';
    document.getElementById('edit-avatar-input').value = currentUser.avatar || '';
    document.getElementById('edit-bio-input').value = currentUser.bio || '';
    document.getElementById('edit-name-modal').classList.remove('hidden');
}

function closeEditNameModal() { document.getElementById('edit-name-modal').classList.add('hidden'); }

function handleEditNameSubmit(e) {
    e.preventDefault();
    if (!currentUser) return;

    const oldEmail = currentUser.email;
    currentUser.name = document.getElementById('edit-name-input').value;
    currentUser.email = document.getElementById('edit-email-input').value;
    currentUser.avatar = document.getElementById('edit-avatar-input').value || currentUser.avatar;
    currentUser.bio = document.getElementById('edit-bio-input').value;

    localStorage.setItem('eduflow_current_user', JSON.stringify(currentUser));
    registerUserInRegistry(currentUser, oldEmail);
    updateHeaderAuthUI();
    closeEditNameModal();
    navigateTo(currentView, selectedCourseId);
}
