// Global cart utilities - runs on all pages
document.addEventListener('DOMContentLoaded', function() {
    updateCartCountDisplay();
});

function updateCartCountDisplay() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.querySelectorAll('a[href*="cart.html"] button').forEach(button => {
        button.textContent = `Cart (${totalItems})`;
    });
}

function getCart() {
    const cartData = localStorage.getItem('couplecloset_cart');
    return cartData ? JSON.parse(cartData) : [];
}

function saveCart(cart) {
    localStorage.setItem('couplecloset_cart', JSON.stringify(cart));
}
