// EduFlow: Savatcha oynasi

// CART MODAL
function openCartModal() {
    renderCartModalItems();
    document.getElementById('cart-modal').classList.remove('hidden');
}

function closeCartModal() {
    document.getElementById('cart-modal').classList.add('hidden');
}

function renderCartModalItems() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-center py-6 text-gray-400 text-sm">Savatcha bo'sh</p>`;
        totalEl.innerText = '0 UZS';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price;
        return `
                    <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700">
                        <div>
                            <h4 class="font-bold text-sm text-gray-900 dark:text-white line-clamp-1">${item.title}</h4>
                            <p class="text-xs text-blue-600 dark:text-blue-400 font-bold">${item.price.toLocaleString()} UZS</p>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 p-1">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                `;
    }).join('');

    totalEl.innerText = `${total.toLocaleString()} UZS`;
}
