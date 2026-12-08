// EduFlow: Kurslar katalogi (catalog.html)

// CATALOG PAGE VIEW
function renderCatalog(container) {
    const t = i18n[currentLang];
    // Qayta chizilganda (masalan, ustoz kurslari yuklanganda) tanlangan filtr va qidiruv saqlanadi
    const prevSel = document.getElementById('category-filter'), prevSearch = document.getElementById('search-input');
    const keepCat = prevSel ? prevSel.value : 'ALL', keepQ = prevSearch ? prevSearch.value : '';
    container.innerHTML = `
                <div class="py-6">
                    <h1 class="text-3xl font-bold mb-6 text-gray-900 dark:text-white">${t.navCatalog}</h1>
                    
                    <!-- SEARCH & FILTER BAR -->
                    <div class="flex flex-col md:flex-row gap-4 mb-8">
                        <div class="flex-1 relative">
                            <i class="fa-solid fa-magnifying-glass absolute left-4 top-3.5 text-gray-400"></i>
                            <input type="text" id="search-input" oninput="filterCourses()" placeholder="Search..." class="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                        </div>
                        <select id="category-filter" onchange="filterCourses()" class="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-sm rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500">
                            <option value="ALL">ALL Categories</option>
                            ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                        </select>
                    </div>

                    <!-- COURSES GRID -->
                    <div id="catalog-courses-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${coursesList.map(c => renderCourseCard(c)).join('')}
                    </div>
                </div>
            `;
    if (keepCat !== 'ALL' || keepQ) {
        const sel = document.getElementById('category-filter');
        if (sel && [...sel.options].some(o => o.value === keepCat)) sel.value = keepCat;
        document.getElementById('search-input').value = keepQ;
        filterCourses();
    }
}

// COURSE CARD RENDERER
function renderCourseCard(course) {
    const isBookmarked = bookmarks.includes(course.id);
    const isInCart = cart.some(item => item.id === course.id);
    const t = i18n[currentLang];

    return `
                <div class="course-card bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
                    <div>
                        <div class="relative overflow-hidden group">
                            <img src="${course.image}" alt="${course.title}" class="w-full h-44 object-cover group-hover:scale-105 transition duration-500">
                            <button onclick="toggleBookmark(${course.id})" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-red-500 transition">
                                <i class="${isBookmarked ? 'fa-solid text-red-500' : 'fa-regular'} fa-bookmark"></i>
                            </button>
                            <span class="absolute bottom-3 left-3 px-2.5 py-1 bg-gray-900/80 backdrop-blur-sm text-white font-semibold text-xs rounded-lg">
                                ${course.category}
                            </span>
                        </div>
                        <div class="p-5">
                            ${course.teacher ? `<div class="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 text-xs font-bold mb-2"><i class="fa-solid fa-chalkboard-user"></i><span>Ustoz kursi</span></div>` : `<div class="flex items-center gap-1.5 text-amber-500 text-xs font-bold mb-2">
                                <i class="fa-solid fa-star"></i>
                                <span>${course.rating}</span>
                                <span class="text-gray-400 font-normal">(${course.reviewsCount} ${t.reviews})</span>
                            </div>`}
                            <h3 ${course.teacher ? 'translate="no"' : ''} onclick="navigateTo('details', ${course.id})" class="font-bold text-gray-900 dark:text-white text-base mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer line-clamp-2">
                                ${course.title}
                            </h3>
                            <p ${course.teacher ? 'translate="no"' : ''} class="text-xs text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1.5">
                                <i class="fa-solid fa-user-tie text-gray-400"></i> ${course.teacher ? escapeHtml(course.instructor) : course.instructor}
                            </p>
                        </div>
                    </div>
                    <div class="px-5 pb-5 pt-0 flex items-center justify-between border-t border-gray-100 dark:border-gray-700/50 mt-auto">
                        <div class="font-extrabold text-blue-600 dark:text-blue-400 text-base">
                            ${course.price.toLocaleString()} UZS
                        </div>
                        <button onclick="addToCart(${course.id})" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${isInCart ? 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100'}">
                            <i class="fa-solid ${isInCart ? 'fa-check' : 'fa-cart-plus'}"></i>
                            <span>${isInCart ? t.cartAdded : t.cartAdd}</span>
                        </button>
                    </div>
                </div>
            `;
}

// FILTER COURSES IN CATALOG
function filterCourses() {
    const searchVal = document.getElementById('search-input')?.value.toLowerCase() || '';
    const catVal = document.getElementById('category-filter')?.value || 'ALL';

    const filtered = coursesList.filter(c => {
        const matchesSearch = c.title.toLowerCase().includes(searchVal) || c.instructor.toLowerCase().includes(searchVal);
        const matchesCat = catVal === 'ALL' || c.category === catVal;
        return matchesSearch && matchesCat;
    });

    const grid = document.getElementById('catalog-courses-grid');
    if (grid) {
        grid.innerHTML = filtered.length > 0
            ? filtered.map(c => renderCourseCard(c)).join('')
            : `<div class="col-span-full text-center py-12 text-gray-500">Hech qanday kurs topilmadi</div>`;
    }
}

// FILTER CATEGORY FROM FOOTER AND NAVIGATE
function filterCategoryAndNavigate(category) {
    if (PAGE_VIEW !== 'catalog') { location.href = pageUrl('catalog', category); return; }
    navigateTo('catalog');
    setTimeout(() => {
        const selectEl = document.getElementById('category-filter');
        if (selectEl) {
            selectEl.value = category;
            filterCourses();
        }
    }, 50);
}
