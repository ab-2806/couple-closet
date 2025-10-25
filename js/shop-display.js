// Display products in shop page
document.addEventListener('DOMContentLoaded', function() {
    const shopGrid = document.getElementById('shop-products');
    
    if (!shopGrid) return;
    
    displayProducts();
    
    function displayProducts() {
        const products = window.productsData || [];
        
        if (products.length === 0) {
            shopGrid.innerHTML = '<p>No products available at the moment.</p>';
            return;
        }
        
        shopGrid.innerHTML = products.map(product => createProductCard(product)).join('');
    }
    
    function createProductCard(product) {
        return `
            <div class="product-card" data-product-id="${product.id}">
                <a href="product-detail.html?id=${product.id}" class="product-link">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p>
                    <span class="view-details">View Details →</span>
                </a>
            </div>
        `;
    }
});
