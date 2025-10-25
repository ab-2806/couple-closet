// Checkout page functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutData();
    initializePaymentMethods();
    initializePlaceOrder();
    
    function loadCheckoutData() {
        const cart = getCart();
        
        if (cart.length === 0) {
            window.location.href = 'cart.html';
            return;
        }
        
        renderCheckoutItems(cart);
        renderCheckoutSummary(cart);
    }
    
    function renderCheckoutItems(cart) {
        const checkoutItemsContainer = document.querySelector('.checkout-items');
        
        if (!checkoutItemsContainer) return;
        
        const itemsHTML = cart.map(item => {
            const itemTotal = item.price * item.quantity;
            const gender = item.gender || 'Unisex';
            const size = item.size || 'M';
            const color = item.color || 'Default';
            
            return `
                <div class="checkout-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${gender} | Size: ${size} | ${color} | Qty: ${item.quantity}</p>
                    </div>
                    <p class="item-price">$${itemTotal.toFixed(2)}</p>
                </div>
            `;
        }).join('');
        
        checkoutItemsContainer.innerHTML = itemsHTML;
    }
    
    function renderCheckoutSummary(cart) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = 9.99;
        const tax = subtotal * 0.09;
        const total = subtotal + shipping + tax;
        
        // Update summary values
        const summaryRows = document.querySelectorAll('.checkout-summary .summary-row');
        if (summaryRows.length >= 3) {
            summaryRows[0].querySelector('span:last-child').textContent = `$${subtotal.toFixed(2)}`;
            summaryRows[1].querySelector('span:last-child').textContent = `$${shipping.toFixed(2)}`;
            summaryRows[2].querySelector('span:last-child').textContent = `$${tax.toFixed(2)}`;
            
            const totalRow = document.querySelector('.checkout-summary .summary-row.total');
            if (totalRow) {
                totalRow.querySelector('span:last-child').textContent = `$${total.toFixed(2)}`;
            }
        }
    }
    
    function initializePaymentMethods() {
        // Payment method switching
        const paymentOptions = document.querySelectorAll('.payment-option');
        const paymentForms = document.querySelectorAll('.payment-form');
        
        paymentOptions.forEach(option => {
            option.addEventListener('click', function() {
                const paymentType = this.getAttribute('data-payment');
                const radio = this.querySelector('input[type="radio"]');
                
                // Remove active class from all options
                paymentOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                this.classList.add('active');
                radio.checked = true;
                
                // Hide all payment forms
                paymentForms.forEach(form => {
                    form.style.display = 'none';
                });
                
                // Show selected payment form
                const selectedForm = document.getElementById(paymentType + '-form');
                if (selectedForm) {
                    selectedForm.style.display = 'block';
                }
            });
        });
        
        // Gateway buttons
        const gatewayButtons = document.querySelectorAll('.gateway-btn');
        gatewayButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const gateway = this.classList.contains('paypal') ? 'PayPal' : 
                               this.classList.contains('apple') ? 'Apple Pay' : 'Google Pay';
                
                alert(`Redirecting to ${gateway}... (Demo mode)`);
                
                setTimeout(() => {
                    document.querySelector('.place-order-btn').click();
                }, 1500);
            });
        });
        
        // Card number formatting
        const cardNumberInput = document.querySelector('input[placeholder="1234 5678 9012 3456"]');
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\s/g, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                e.target.value = formattedValue;
            });
        }
        
        // Expiry date formatting
        const expiryInput = document.querySelector('input[placeholder="MM/YY"]');
        if (expiryInput) {
            expiryInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                }
                e.target.value = value;
            });
        }
    }
    
    function initializePlaceOrder() {
        const placeOrderBtn = document.querySelector('.place-order-btn');
        
        if (!placeOrderBtn) return;
        
        placeOrderBtn.addEventListener('click', function() {
            // Basic validation
            const firstName = document.querySelector('input[placeholder="John"]');
            const email = document.querySelector('input[type="email"]');
            
            if (!firstName || firstName.value.trim() === '' || !email || email.value.trim() === '') {
                alert('Please fill in all required shipping information');
                return;
            }
            
            // Simulate order processing
            this.textContent = 'Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                // Clear cart
                localStorage.removeItem('couplecloset_cart');
                
                alert('Order placed successfully! Thank you for shopping with Couple Closet.');
                window.location.href = 'account.html';
            }, 2000);
        });
    }
    
    function getCart() {
        const cartData = localStorage.getItem('couplecloset_cart');
        return cartData ? JSON.parse(cartData) : [];
    }
});
