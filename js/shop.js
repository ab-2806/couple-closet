// Production-grade shop page functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeShop();
    
    function initializeShop() {
        updateCartCountDisplay();
        attachAddToCartListeners();
    }
    
    function attachAddToCartListeners() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const productCard = this.closest('.product-card');
                const product = extractProductData(productCard);
                
                // Add to cart
                addProductToCart(product);
                
                // Show visual feedback
                showAddToCartFeedback(this);
                
                // Update cart count
                updateCartCountDisplay();
            });
        });
    }
    
    function extractProductData(productCard) {
        const name = productCard.querySelector('h3').textContent.trim();
        const priceText = productCard.querySelector('.price').textContent.trim();
        const price = parseFloat(priceText.replace('$', ''));
        const image = productCard.querySelector('img').src;
        
        return {
            id: generateProductId(name),
            name: name,
            price: price,
            priceText: priceText,
            image: image,
            quantity: 1
        };
    }
    
    function generateProductId(name) {
        return name.toLowerCase().replace(/\s+/g, '-');
    }
    
    function addProductToCart(product) {
        let cart = getCart();
        
        // Check if product already exists
        const existingIndex = cart.findIndex(item => item.id === product.id);
        
        if (existingIndex !== -1) {
            // Increase quantity
            cart[existingIndex].quantity += 1;
        } else {
            // Add new product
            cart.push(product);
        }
        
        saveCart(cart);
    }
    
    function showAddToCartFeedback(button) {
        const originalText = button.textContent;
        const originalBg = button.style.background;
        
        button.textContent = '✓ Added!';
        button.style.background = '#28a745';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = originalBg;
            button.disabled = false;
        }, 1500);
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
