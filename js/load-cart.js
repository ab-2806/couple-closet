// Production-grade cart page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    
    function initializeCart() {
        renderCart();
        updateCartCountDisplay();
    }
    
    function renderCart() {
        const cart = getCart();
        const cartContainer = document.getElementById('cart-container');
        
        if (!cartContainer) return;
        
        if (cart.length === 0) {
            showEmptyCart(cartContainer);
            return;
        }
        
        const cartHTML = buildCartHTML(cart);
        cartContainer.innerHTML = cartHTML;
        
        // Attach event listeners
        attachCartEventListeners();
    }
    
    function showEmptyCart(container) {
        container.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some amazing couple outfits to get started!</p>
                <a href="shop.html" class="cta-btn" style="display: inline-block; margin-top: 20px; text-decoration: none;">
                    Continue Shopping
                </a>
            </div>
        `;
    }
    
    function buildCartHTML(cart) {
        const calculations = calculateCartTotals(cart);
        const itemsHTML = cart.map((item, index) => buildCartItemHTML(item, index)).join('');
        
        return `
            <div class="cart-items">
                ${itemsHTML}
            </div>
            
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span class="subtotal-value">$${calculations.subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span class="shipping-value">$${calculations.shipping.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (9%)</span>
                    <span class="tax-value">$${calculations.tax.toFixed(2)}</span>
                </div>
                <div class="summary-row total">
                    <span>Total</span>
                    <span class="total-value">$${calculations.total.toFixed(2)}</span>
                </div>
                <a href="checkout.html">
                    <button class="checkout-btn">Proceed to Checkout</button>
                </a>
            </div>
        `;
    }
    
    function buildCartItemHTML(item, index) {
        const itemTotal = item.price * item.quantity;
        const gender = item.gender || 'Unisex';
        const size = item.size || 'M';
        const color = item.color || 'Default';
        
        return `
            <div class="cart-item" data-index="${index}" data-product-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p><strong>Gender:</strong> ${gender}</p>
                    <p><strong>Size:</strong> ${size}</p>
                    <p><strong>Color:</strong> ${color}</p>
                    <div class="quantity-controls">
                        <button class="qty-minus" data-action="decrease">-</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-plus" data-action="increase">+</button>
                    </div>
                </div>
                <div class="item-actions">
                    <p class="item-price">$${itemTotal.toFixed(2)}</p>
                    <p class="unit-price">($${item.price.toFixed(2)} each)</p>
                    <button class="remove-btn" data-action="remove">Remove</button>
                </div>
            </div>
        `;
    }
    
    function calculateCartTotals(cart) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 0 ? 9.99 : 0;
        const tax = subtotal * 0.09;
        const total = subtotal + shipping + tax;
        
        return { subtotal, shipping, tax, total };
    }
    
    function attachCartEventListeners() {
        // Quantity increase buttons
        document.querySelectorAll('.qty-plus').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.closest('.cart-item').dataset.index);
                updateQuantity(index, 1);
            });
        });
        
        // Quantity decrease buttons
        document.querySelectorAll('.qty-minus').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.closest('.cart-item').dataset.index);
                updateQuantity(index, -1);
            });
        });
        
        // Remove buttons
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.closest('.cart-item').dataset.index);
                removeItem(index);
            });
        });
    }
    
    function updateQuantity(index, change) {
        let cart = getCart();
        
        if (index < 0 || index >= cart.length) return;
        
        cart[index].quantity += change;
        
        // Remove item if quantity is 0
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        saveCart(cart);
        renderCart();
        updateCartCountDisplay();
        animateSummaryUpdate();
    }
    
    function removeItem(index) {
        let cart = getCart();
        
        if (index < 0 || index >= cart.length) return;
        
        const cartItem = document.querySelector(`.cart-item[data-index="${index}"]`);
        
        // Animate removal
        if (cartItem) {
            cartItem.style.opacity = '0';
            cartItem.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                cart.splice(index, 1);
                saveCart(cart);
                renderCart();
                updateCartCountDisplay();
            }, 300);
        }
    }
    
    function animateSummaryUpdate() {
        const elements = [
            '.subtotal-value',
            '.shipping-value',
            '.tax-value',
            '.total-value'
        ];
        
        elements.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.transition = 'all 0.3s ease';
                element.style.transform = 'scale(1.15)';
                element.style.color = '#e63946';
                
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                    element.style.color = '';
                }, 300);
            }
        });
    }
    
    function updateCartCountDisplay() {
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        document.querySelectorAll('a[href*="cart.html"] button').forEach(button => {
            button.textContent = `Cart (${totalItems})`;
        });
    }
    
    // Cart storage helpers
    function getCart() {
        const cartData = localStorage.getItem('couplecloset_cart');
        return cartData ? JSON.parse(cartData) : [];
    }
    
    function saveCart(cart) {
        localStorage.setItem('couplecloset_cart', JSON.stringify(cart));
    }
});
