// EduFlow: Aloqa (contact.html)

// CONTACT VIEW
function renderContact(container) {
    container.innerHTML = `
                <div class="py-12 max-w-3xl mx-auto space-y-6">
                    <h1 class="text-3xl font-bold text-gray-900 dark:text-white text-center">Biz Bilan Bog'lanish</h1>
                    <div class="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-lg space-y-4">
                        <div>
                            <label class="block text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">XABAR NOMI</label>
                            <input type="text" placeholder="Mavzu" class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl outline-none text-sm">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-gray-600 dark:text-gray-300 mb-1">XABARINGIZ</label>
                            <textarea rows="4" placeholder="Savol yoki taklifingizni yozing..." class="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl outline-none text-sm"></textarea>
                        </div>
                        <button onclick="alert('Xabaringiz yuborildi!')" class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition">
                            Yuborish
                        </button>
                    </div>
                </div>
            `;
}

// BOOKMARKS & CART ACTIONS
function toggleBookmark(id) {
    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(bId => bId !== id);
    } else {
        bookmarks.push(id);
    }
    localStorage.setItem('eduflow_bookmarks', JSON.stringify(bookmarks));
    updateCartAndBookmarkCounts();
    navigateTo(currentView, selectedCourseId);
}

function addToCart(id) {
    const course = coursesList.find(c => c.id === id);
    if (!course) return;

    if (!cart.some(item => item.id === id)) {
        cart.push(course);
        localStorage.setItem('eduflow_cart', JSON.stringify(cart));
        updateCartAndBookmarkCounts();
        navigateTo(currentView, selectedCourseId);
    } else {
        openCartModal();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('eduflow_cart', JSON.stringify(cart));
    updateCartAndBookmarkCounts();
    renderCartModalItems();
    navigateTo(currentView, selectedCourseId);
}

function updateCartAndBookmarkCounts() {
    document.getElementById('bookmark-count').innerText = bookmarks.length;
    document.getElementById('cart-count').innerText = cart.length;
}
