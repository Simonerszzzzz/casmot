// Product Database
const products = [
    {
        id: 1,
        name: 'Classic Black Slide',
        category: 'slides',
        price: 899,
        emoji: '🖤',
        description: 'Comfortable everyday slides'
    },
    {
        id: 2,
        name: 'White Comfort Slide',
        category: 'slides',
        price: 899,
        emoji: '🤍',
        description: 'Premium white slides'
    },
    {
        id: 3,
        name: 'Black & White Sandal',
        category: 'sandals',
        price: 1299,
        emoji: '👟',
        description: 'Two-tone elegant sandals'
    },
    {
        id: 4,
        name: 'Minimalist Black Sandal',
        category: 'sandals',
        price: 1199,
        emoji: '🦴',
        description: 'Sleek minimalist design'
    },
    {
        id: 5,
        name: 'Black Sneaker Pro',
        category: 'sneakers',
        price: 2499,
        emoji: '⚫',
        description: 'Professional black sneakers'
    },
    {
        id: 6,
        name: 'White Sneaker Plus',
        category: 'sneakers',
        price: 2499,
        emoji: '⚪',
        description: 'Premium white sneakers'
    },
    {
        id: 7,
        name: 'Monochrome Lifestyle Shoe',
        category: 'sneakers',
        price: 2799,
        emoji: '🎨',
        description: 'Black and white lifestyle shoe'
    },
    {
        id: 8,
        name: 'Urban Black Sandal',
        category: 'sandals',
        price: 1099,
        emoji: '🏙️',
        description: 'Urban style sandal'
    }
];

// Shopping Cart
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    loadCart();
});

// Display Products
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category.toUpperCase()}</div>
                <div class="product-price">₱${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="btn-add" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts(category) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display products
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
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
    showNotification('Added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart();
}

// Update Quantity
function updateQuantity(productId, quantity) {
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

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items display
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="padding: 2rem; text-align: center; color: #999;">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₱${item.price.toLocaleString()}</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
        `).join('');
    }

    // Update totals
    updateCartSummary();
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 100;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `₱${subtotal.toLocaleString()}`;
    document.getElementById('shipping').textContent = `₱${shipping.toLocaleString()}`;
    document.getElementById('total').textContent = `₱${total.toLocaleString()}`;
}

// Toggle Cart Modal
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.toggle('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = total > 1000 ? 0 : 100;
    const finalTotal = total + shipping;

    alert(`Thank you for your order!\n\nTotal Amount: ₱${finalTotal.toLocaleString()}\n\nYour order will be delivered within 3-5 business days.`);
    
    cart = [];
    updateCartUI();
    saveCart();
    toggleCart();
}

// Contact Form
function handleContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Local Storage Functions
function saveCart() {
    localStorage.setItem('slidePHCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('slidePHCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #000;
        color: #fff;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        z-index: 300;
        animation: fadeInOut 2s ease-in-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 2000);
}

// Animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);