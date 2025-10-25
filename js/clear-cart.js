// Utility to clear cart - run this in browser console if needed
function clearCart() {
    localStorage.removeItem('cart');
    localStorage.removeItem('couplecloset_cart');
    console.log('Cart cleared successfully!');
    window.location.reload();
}

// Auto-clear old cart format on first load
if (localStorage.getItem('cart') && !localStorage.getItem('couplecloset_cart')) {
    console.log('Migrating old cart format...');
    localStorage.removeItem('cart');
}
