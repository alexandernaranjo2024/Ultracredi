// Datos de productos basados en la página original
const products = [
    {
        id: 1,
        name: "HONOR X5b // 4RAM 128GB",
        brand: "HONOR",
        originalPrice: 150000,
        currentPrice: 100000,
        discount: 33,
        image: "📱",
        category: "honor",
        initialPayment: 100000,
        installments12: 85500,
        installments16: 69322,
        rating: 4.5,
        popularity: 95
    },
    {
        id: 2,
        name: "INFINIX HOT 50PRO+ // 8RAM 256GB",
        brand: "INFINIX",
        originalPrice: 330000,
        currentPrice: 260000,
        discount: 21,
        image: "📱",
        category: "infinix",
        initialPayment: 260000,
        installments12: 120017,
        installments16: 96086,
        rating: 4.3,
        popularity: 88
    },
    {
        id: 3,
        name: "INFINIX NOTE 50S 5g // 8RAM 256GB",
        brand: "INFINIX",
        originalPrice: 390000,
        currentPrice: 300000,
        discount: 23,
        image: "📱",
        category: "infinix",
        initialPayment: 300000,
        installments12: 141838,
        installments16: 113556,
        rating: 4.4,
        popularity: 92
    },
    {
        id: 4,
        name: "MOTO EDGE 50 FUSION // 8RAM 256GB",
        brand: "MOTOROLA",
        originalPrice: 350000,
        currentPrice: 300000,
        discount: 14,
        image: "📱",
        category: "motorola",
        initialPayment: 300000,
        installments12: 156000,
        installments16: 125000,
        rating: 4.6,
        popularity: 90
    },
    {
        id: 5,
        name: "MOTO G04S 4RAM 128GB",
        brand: "MOTOROLA",
        originalPrice: 180000,
        currentPrice: 120000,
        discount: 33,
        image: "📱",
        category: "motorola",
        initialPayment: 120000,
        installments12: 78389,
        installments16: 63559,
        rating: 4.2,
        popularity: 85
    },
    {
        id: 6,
        name: "MOTOROLA G15 // 8RAM 256GB",
        brand: "MOTOROLA",
        originalPrice: 160000,
        currentPrice: 100000,
        discount: 38,
        image: "📱",
        category: "motorola",
        initialPayment: 100000,
        installments12: 107800,
        installments16: 87300,
        rating: 4.1,
        popularity: 82
    },
    {
        id: 7,
        name: "MOTOROLA G55 5g // 8RAM 256GB",
        brand: "MOTOROLA",
        originalPrice: 320000,
        currentPrice: 280000,
        discount: 13,
        image: "📱",
        category: "motorola",
        initialPayment: 280000,
        installments12: 116899,
        installments16: 93590,
        rating: 4.5,
        popularity: 89
    },
    {
        id: 8,
        name: "OPPO A60 // 8RAM 256GB",
        brand: "OPPO",
        originalPrice: 190000,
        currentPrice: 160000,
        discount: 16,
        image: "📱",
        category: "oppo",
        initialPayment: 160000,
        installments12: 138019,
        installments16: 110500,
        rating: 4.3,
        popularity: 87
    },
    {
        id: 9,
        name: "OPPO A79 5g // 8RAM 256GB",
        brand: "OPPO",
        originalPrice: 190000,
        currentPrice: 170000,
        discount: 11,
        image: "📱",
        category: "oppo",
        initialPayment: 170000,
        installments12: 144020,
        installments16: 115300,
        rating: 4.4,
        popularity: 91
    },
    {
        id: 10,
        name: "OPPO A80 5g // 8RAM 256GB",
        brand: "OPPO",
        originalPrice: 250000,
        currentPrice: 180000,
        discount: 28,
        image: "📱",
        category: "oppo",
        initialPayment: 180000,
        installments12: 125000,
        installments16: 100500,
        rating: 4.6,
        popularity: 94
    },
    {
        id: 11,
        name: "REDMI 14C // 4RAM 128GB",
        brand: "REDMI",
        originalPrice: 145000,
        currentPrice: 100000,
        discount: 31,
        image: "📱",
        category: "redmi",
        initialPayment: 100000,
        installments12: 94312,
        installments16: 76500,
        rating: 4.2,
        popularity: 86
    },
    {
        id: 12,
        name: "REDMI 14C // 8RAM 256GB",
        brand: "REDMI",
        originalPrice: 195000,
        currentPrice: 160000,
        discount: 18,
        image: "📱",
        category: "redmi",
        initialPayment: 160000,
        installments12: 106900,
        installments16: 86700,
        rating: 4.4,
        popularity: 88
    },
    {
        id: 13,
        name: "REDMI NOTE 14 // 8RAM 256GB",
        brand: "REDMI",
        originalPrice: 302000,
        currentPrice: 250000,
        discount: 17,
        image: "📱",
        category: "redmi",
        initialPayment: 250000,
        installments12: 112800,
        installments16: 92000,
        rating: 4.5,
        popularity: 93
    },
    {
        id: 14,
        name: "REDMI NOTE 14PRO 4G // 8RAM 256GB",
        brand: "REDMI",
        originalPrice: 390000,
        currentPrice: 340000,
        discount: 13,
        image: "📱",
        category: "redmi",
        initialPayment: 340000,
        installments12: 150021,
        installments16: 120017,
        rating: 4.7,
        popularity: 96
    },
    {
        id: 15,
        name: "REDMI NOTE 14PRO 5g // 8RAM 256GB",
        brand: "REDMI",
        originalPrice: 420000,
        currentPrice: 390000,
        discount: 7,
        image: "📱",
        category: "redmi",
        initialPayment: 380000,
        installments12: 164000,
        installments16: 131000,
        rating: 4.8,
        popularity: 98
    },
    {
        id: 16,
        name: "SAMSUNG A06 // 4RAM 128GB",
        brand: "SAMSUNG",
        originalPrice: 160000,
        currentPrice: 120000,
        discount: 25,
        image: "📱",
        category: "samsung",
        initialPayment: 120000,
        installments12: 84252,
        installments16: 68300,
        rating: 4.3,
        popularity: 89
    }
];

// Estado global de la aplicación
let currentProducts = [...products];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentPage = 1;
let productsPerPage = 16;
let currentView = 'grid';
let currentSort = 'popularity';
let currentCategory = 'all';
let priceRange = { min: 0, max: 500000 };

// Elementos del DOM
const productsGrid = document.getElementById('productsGrid');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const closeCart = document.getElementById('closeCart');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const productsPerPageSelect = document.getElementById('productsPerPage');
const priceRangeInput = document.getElementById('priceRange');
const minPriceSpan = document.getElementById('minPrice');
const maxPriceSpan = document.getElementById('maxPrice');
const resetPriceBtn = document.getElementById('resetPrice');
const pagination = document.getElementById('pagination');
const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const closeChat = document.getElementById('closeChat');

// Funciones de utilidad
function formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(price);
}

function formatNumber(num) {
    return new Intl.NumberFormat('es-CO').format(num);
}

// Renderizar productos
function renderProducts() {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No se encontraron productos</div>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card ${currentView === 'list' ? 'list-view' : ''}" data-id="${product.id}">
            <div class="product-image">
                ${product.image}
                <div class="promo-badge">Promo ${product.discount}%</div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-title">${product.name}</div>
                <div class="product-prices">
                    <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    <span class="current-price">${formatPrice(product.currentPrice)}</span>
                </div>
                <div class="payment-options">
                    <div class="payment-option">
                        <span class="label">Inicial:</span>
                        <span class="amount">${formatPrice(product.initialPayment)}</span>
                    </div>
                    <div class="payment-option">
                        <span class="label">12 Cuotas:</span>
                        <span class="amount">${formatPrice(product.installments12)}</span>
                    </div>
                    <div class="payment-option">
                        <span class="label">16 Cuotas:</span>
                        <span class="amount">${formatPrice(product.installments16)}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                        Añadir
                    </button>
                    <button class="btn btn-secondary">
                        <i class="fas fa-balance-scale"></i>
                        Comparar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    renderPagination();
}

// Renderizar paginación
function renderPagination() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Botón anterior
    paginationHTML += `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Números de página
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<span>...</span>';
        }
    }
    
    // Botón siguiente
    paginationHTML += `
        <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Cambiar página
function changePage(page) {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Filtrar productos
function filterProducts() {
    let filtered = [...products];
    
    // Filtro por categoría
    if (currentCategory !== 'all') {
        filtered = filtered.filter(product => product.category === currentCategory);
    }
    
    // Filtro por precio
    filtered = filtered.filter(product => 
        product.currentPrice >= priceRange.min && 
        product.currentPrice <= priceRange.max
    );
    
    // Filtro por búsqueda
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm)
        );
    }
    
    // Ordenar productos
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.currentPrice - b.currentPrice);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.currentPrice - a.currentPrice);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        case 'popularity':
        default:
            filtered.sort((a, b) => b.popularity - a.popularity);
            break;
    }
    
    currentProducts = filtered;
    currentPage = 1;
    renderProducts();
}

// Agregar al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    saveCart();
    
    // Mostrar notificación
    showNotification(`${product.name} agregado al carrito`);
}

// Remover del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart();
}

// Actualizar cantidad en carrito
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            updateCartUI();
            saveCart();
        }
    }
}

// Actualizar UI del carrito
function updateCartUI() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Tu carrito está vacío</div>';
        cartSubtotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.currentPrice)}</div>
                <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((total, item) => total + (item.currentPrice * item.quantity), 0);
    cartSubtotal.textContent = formatNumber(subtotal);
}

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Mostrar notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar
    updateCartUI();
    renderProducts();
    
    // Carrito
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('open');
    });
    
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    });
    
    cartOverlay.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('open');
    });
    
    // Búsqueda
    searchInput.addEventListener('input', debounce(filterProducts, 300));
    
    // Ordenamiento
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterProducts();
    });
    
    // Productos por página
    productsPerPageSelect.addEventListener('change', (e) => {
        productsPerPage = e.target.value === 'all' ? currentProducts.length : parseInt(e.target.value);
        currentPage = 1;
        renderProducts();
    });
    
    // Filtro de precio
    priceRangeInput.addEventListener('input', (e) => {
        priceRange.max = parseInt(e.target.value);
        maxPriceSpan.textContent = formatNumber(priceRange.max);
        filterProducts();
    });
    
    resetPriceBtn.addEventListener('click', () => {
        priceRange = { min: 0, max: 500000 };
        priceRangeInput.value = 500000;
        minPriceSpan.textContent = '0';
        maxPriceSpan.textContent = '500,000';
        filterProducts();
    });
    
    // Vista de productos
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const view = e.target.dataset.view;
            if (view === 'list') {
                currentView = 'list';
                productsGrid.classList.add('list-view');
            } else {
                currentView = 'grid';
                productsGrid.classList.remove('list-view');
                productsGrid.style.gridTemplateColumns = `repeat(auto-fill, minmax(${280 - (4 - parseInt(view)) * 20}px, 1fr))`;
            }
            renderProducts();
        });
    });
    
    // Categorías
    document.querySelectorAll('[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentCategory = e.target.dataset.category;
            filterProducts();
        });
    });
    
    // WhatsApp Chat
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('open');
    });
    
    closeChat.addEventListener('click', () => {
        chatWindow.classList.remove('open');
    });
});

// Función debounce para optimizar búsquedas
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// CSS para animaciones de notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.5rem;
    }
    
    .cart-item-quantity button {
        width: 30px;
        height: 30px;
        border: 1px solid #e5e7eb;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .cart-item-quantity button:hover {
        background: #f3f4f6;
    }
    
    .cart-item-quantity span {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
    
    .empty-cart {
        text-align: center;
        padding: 2rem;
        color: #6b7280;
    }
    
    .no-products {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: #6b7280;
        font-size: 1.2rem;
    }
`;
document.head.appendChild(style);
