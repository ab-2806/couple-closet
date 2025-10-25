// Product detail page functionality
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }
    
    loadProductDetails(productId);
    loadRelatedProducts(productId);
});

function loadProductDetails(productId) {
    const product = window.productsData.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('product-detail').innerHTML = '<p>Product not found.</p>';
        return;
    }
    
    // Update breadcrumb
    document.getElementById('breadcrumb-product').textContent = product.name;
    document.title = `${product.name} - Couple Closet`;
    
    // Render product detail
    renderProductDetail(product);
    renderProductDescription(product);
    
    // Initialize functionality
    initializeImageGallery();
    initializeColorSelector();
    initializeSizeSelector();
    initializeGenderSelector();
    initializeAddToCart(product);
    initializeWishlist(product);
    initializeSocialShare(product);
    initializeSizeChart();
}

function renderProductDetail(product) {
    const container = document.getElementById('product-detail');
    
    const imagesHTML = product.images.map((img, index) => 
        `<img src="${img}" alt="${product.name}" class="${index === 0 ? 'active' : ''}" data-index="${index}">`
    ).join('');
    
    const thumbnailsHTML = product.images.map((img, index) => 
        `<img src="${img}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">`
    ).join('');
    
    const colorsHTML = product.colors.map((color, index) => 
        `<div class="color-option ${index === 0 ? 'selected' : ''}" 
              style="background-color: ${color}" 
              data-color="${color}"
              data-color-name="${product.colorNames[index]}"
              title="${product.colorNames[index]}">
        </div>`
    ).join('');
    
    const sizesHTML = product.sizes.map((size, index) => 
        `<div class="size-option ${index === 2 ? 'selected' : ''}" data-size="${size}">${size}</div>`
    ).join('');
    
    container.innerHTML = `
        <div class="product-images">
            <div class="main-image-container">
                ${imagesHTML}
                <button class="wishlist-btn" data-product-id="${product.id}">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="image-thumbnails">
                ${thumbnailsHTML}
            </div>
        </div>
        
        <div class="product-info">
            <h1 class="product-title">${product.name}</h1>
            <div class="product-rating">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star-half-alt"></i>
                <span class="rating-text">4.8 (127 reviews)</span>
            </div>
            
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                <span class="original-price">$${(product.price * 1.3).toFixed(2)}</span>
                <span class="discount-badge">23% OFF</span>
            </div>
            
            <p class="product-short-desc">${product.description}</p>
            
            <div class="product-options">
                <div class="option-group">
                    <label>Gender: <span class="selected-gender">For Him</span></label>
                    <div class="gender-selector">
                        <div class="gender-option selected" data-gender="him">
                            <i class="fas fa-mars"></i> For Him
                        </div>
                        <div class="gender-option" data-gender="her">
                            <i class="fas fa-venus"></i> For Her
                        </div>
                    </div>
                </div>
                
                <div class="option-group">
                    <label>Color: <span class="selected-color">${product.colorNames[0]}</span></label>
                    <div class="color-selector">
                        ${colorsHTML}
                    </div>
                </div>
                
                <div class="option-group">
                    <label>Size: <span class="selected-size">M</span></label>
                    <div class="size-selector">
                        ${sizesHTML}
                    </div>
                    <a href="#" class="size-guide-link">Size Guide</a>
                </div>
                
                <div class="option-group">
                    <label>Quantity:</label>
                    <div class="quantity-selector-detail">
                        <button class="qty-btn minus">-</button>
                        <input type="number" value="1" min="1" max="10" class="qty-input">
                        <button class="qty-btn plus">+</button>
                    </div>
                </div>
            </div>
            
            <div class="product-actions">
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="buy-now-btn">
                    <i class="fas fa-bolt"></i> Buy Now
                </button>
            </div>
            
            <div class="product-meta">
                <div class="meta-item">
                    <i class="fas fa-truck"></i>
                    <span>Free shipping on orders over $50</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-undo"></i>
                    <span>30-day return policy</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-shield-alt"></i>
                    <span>Secure checkout</span>
                </div>
            </div>
            
            <div class="social-share">
                <label>Share:</label>
                <div class="share-buttons">
                    <button class="share-btn facebook" data-platform="facebook">
                        <i class="fab fa-facebook-f"></i>
                    </button>
                    <button class="share-btn twitter" data-platform="twitter">
                        <i class="fab fa-twitter"></i>
                    </button>
                    <button class="share-btn pinterest" data-platform="pinterest">
                        <i class="fab fa-pinterest-p"></i>
                    </button>
                    <button class="share-btn whatsapp" data-platform="whatsapp">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                    <button class="share-btn link" data-platform="link">
                        <i class="fas fa-link"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderProductDescription(product) {
    const container = document.getElementById('product-description');
    
    const featuresHTML = product.features.map(feature => 
        `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
    ).join('');
    
    container.innerHTML = `
        <div class="description-tabs">
            <button class="tab-btn active" data-tab="details">Product Details</button>
            <button class="tab-btn" data-tab="features">Features</button>
            <button class="tab-btn" data-tab="care">Care Instructions</button>
            <button class="tab-btn" data-tab="reviews">Reviews (127)</button>
        </div>
        
        <div class="tab-content active" id="details-tab">
            <h3>About This Product</h3>
            <p>${product.description}</p>
            <p>These coordinated outfits are designed for couples who want to express their bond through fashion. Made with premium materials and attention to detail, each piece is crafted to provide comfort, style, and durability.</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Material:</strong> Premium cotton blend</p>
            <p><strong>Fit:</strong> True to size, unisex design</p>
        </div>
        
        <div class="tab-content" id="features-tab">
            <h3>Key Features</h3>
            <ul class="features-list">
                ${featuresHTML}
            </ul>
        </div>
        
        <div class="tab-content" id="care-tab">
            <h3>Care Instructions</h3>
            <ul class="care-list">
                <li><i class="fas fa-tint"></i> Machine wash cold with similar colors</li>
                <li><i class="fas fa-ban"></i> Do not bleach</li>
                <li><i class="fas fa-temperature-low"></i> Tumble dry low</li>
                <li><i class="fas fa-fire"></i> Iron on low heat if needed</li>
                <li><i class="fas fa-hand-sparkles"></i> Professional dry clean optional</li>
            </ul>
        </div>
        
        <div class="tab-content" id="reviews-tab">
            <h3>Customer Reviews</h3>
            <div class="review-summary">
                <div class="overall-rating">
                    <span class="rating-number">4.8</span>
                    <div class="rating-stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <span class="total-reviews">Based on 127 reviews</span>
                </div>
            </div>
            
            <div class="reviews-list">
                <div class="review-item">
                    <div class="review-header">
                        <strong>Sarah & Mike</strong>
                        <div class="review-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                    </div>
                    <p class="review-text">Absolutely love these! Perfect quality and fit. We got so many compliments on our anniversary trip!</p>
                    <span class="review-date">2 weeks ago</span>
                </div>
                
                <div class="review-item">
                    <div class="review-header">
                        <strong>Emily & Jake</strong>
                        <div class="review-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="far fa-star"></i>
                        </div>
                    </div>
                    <p class="review-text">Great quality! Colors are vibrant and fabric is super comfortable. Only wish there were more size options.</p>
                    <span class="review-date">1 month ago</span>
                </div>
            </div>
        </div>
    `;
    
    // Initialize tabs
    initializeTabs();
}

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked
            this.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

function initializeImageGallery() {
    const mainImages = document.querySelectorAll('.main-image-container img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            
            // Remove active from all
            mainImages.forEach(img => img.classList.remove('active'));
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Add active to selected
            mainImages[index].classList.add('active');
            this.classList.add('active');
        });
    });
}

function initializeGenderSelector() {
    const genderOptions = document.querySelectorAll('.gender-option');
    const selectedGenderSpan = document.querySelector('.selected-gender');
    
    genderOptions.forEach(option => {
        option.addEventListener('click', function() {
            genderOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const gender = this.getAttribute('data-gender');
            selectedGenderSpan.textContent = gender === 'him' ? 'For Him' : 'For Her';
        });
    });
}

function initializeColorSelector() {
    const colorOptions = document.querySelectorAll('.color-option');
    const selectedColorSpan = document.querySelector('.selected-color');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const colorName = this.getAttribute('data-color-name');
            selectedColorSpan.textContent = colorName;
        });
    });
}

function initializeSizeSelector() {
    const sizeOptions = document.querySelectorAll('.size-option');
    const selectedSizeSpan = document.querySelector('.selected-size');
    
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            sizeOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const size = this.getAttribute('data-size');
            selectedSizeSpan.textContent = size;
        });
    });
}

function initializeAddToCart(product) {
    const qtyInput = document.querySelector('.qty-input');
    const minusBtn = document.querySelector('.quantity-selector-detail .minus');
    const plusBtn = document.querySelector('.quantity-selector-detail .plus');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const buyNowBtn = document.querySelector('.buy-now-btn');
    
    // Quantity controls
    minusBtn.addEventListener('click', () => {
        let qty = parseInt(qtyInput.value);
        if (qty > 1) {
            qtyInput.value = qty - 1;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        let qty = parseInt(qtyInput.value);
        if (qty < 10) {
            qtyInput.value = qty + 1;
        }
    });
    
    // Add to cart
    addToCartBtn.addEventListener('click', function() {
        const quantity = parseInt(qtyInput.value);
        const selectedColor = document.querySelector('.color-option.selected').getAttribute('data-color-name');
        const selectedSize = document.querySelector('.size-option.selected').getAttribute('data-size');
        const selectedGender = document.querySelector('.gender-option.selected').getAttribute('data-gender');
        const genderText = selectedGender === 'him' ? 'For Him' : 'For Her';
        
        const cartProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            priceText: `$${product.price.toFixed(2)}`,
            image: product.image,
            quantity: quantity,
            color: selectedColor,
            size: selectedSize,
            gender: genderText
        };
        
        addProductToCart(cartProduct);
        
        // Visual feedback
        this.innerHTML = '<i class="fas fa-check"></i> Added to Cart!';
        this.style.background = '#28a745';
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            this.style.background = '';
        }, 2000);
        
        updateCartCountDisplay();
    });
    
    // Buy now
    buyNowBtn.addEventListener('click', function() {
        const quantity = parseInt(qtyInput.value);
        const selectedColor = document.querySelector('.color-option.selected').getAttribute('data-color-name');
        const selectedSize = document.querySelector('.size-option.selected').getAttribute('data-size');
        const selectedGender = document.querySelector('.gender-option.selected').getAttribute('data-gender');
        const genderText = selectedGender === 'him' ? 'For Him' : 'For Her';
        
        const cartProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            priceText: `$${product.price.toFixed(2)}`,
            image: product.image,
            quantity: quantity,
            color: selectedColor,
            size: selectedSize,
            gender: genderText
        };
        
        addProductToCart(cartProduct);
        window.location.href = 'checkout.html';
    });
}

function initializeSizeChart() {
    const sizeGuideLink = document.querySelector('.size-guide-link');
    
    sizeGuideLink.addEventListener('click', function(e) {
        e.preventDefault();
        showSizeChartModal();
    });
}

function showSizeChartModal() {
    const modal = document.createElement('div');
    modal.className = 'size-chart-modal';
    modal.innerHTML = `
        <div class="size-chart-content">
            <button class="close-modal">&times;</button>
            <h2>Size Guide</h2>
            
            <div class="size-chart-tabs">
                <button class="size-tab active" data-gender="male">For Him</button>
                <button class="size-tab" data-gender="female">For Her</button>
            </div>
            
            <div class="size-chart-table active" id="male-chart">
                <h3>Men's Sizing (inches)</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest</th>
                            <th>Waist</th>
                            <th>Hips</th>
                            <th>Sleeve</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>XS</td>
                            <td>33-35</td>
                            <td>27-29</td>
                            <td>33-35</td>
                            <td>32</td>
                        </tr>
                        <tr>
                            <td>S</td>
                            <td>35-37</td>
                            <td>29-31</td>
                            <td>35-37</td>
                            <td>33</td>
                        </tr>
                        <tr>
                            <td>M</td>
                            <td>38-40</td>
                            <td>32-34</td>
                            <td>38-40</td>
                            <td>34</td>
                        </tr>
                        <tr>
                            <td>L</td>
                            <td>41-43</td>
                            <td>35-37</td>
                            <td>41-43</td>
                            <td>35</td>
                        </tr>
                        <tr>
                            <td>XL</td>
                            <td>44-46</td>
                            <td>38-40</td>
                            <td>44-46</td>
                            <td>36</td>
                        </tr>
                        <tr>
                            <td>XXL</td>
                            <td>47-49</td>
                            <td>41-43</td>
                            <td>47-49</td>
                            <td>37</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="size-chart-table" id="female-chart">
                <h3>Women's Sizing (inches)</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Bust</th>
                            <th>Waist</th>
                            <th>Hips</th>
                            <th>Sleeve</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>XS</td>
                            <td>31-33</td>
                            <td>24-26</td>
                            <td>34-36</td>
                            <td>30</td>
                        </tr>
                        <tr>
                            <td>S</td>
                            <td>33-35</td>
                            <td>26-28</td>
                            <td>36-38</td>
                            <td>31</td>
                        </tr>
                        <tr>
                            <td>M</td>
                            <td>35-37</td>
                            <td>28-30</td>
                            <td>38-40</td>
                            <td>32</td>
                        </tr>
                        <tr>
                            <td>L</td>
                            <td>37-39</td>
                            <td>30-32</td>
                            <td>40-42</td>
                            <td>33</td>
                        </tr>
                        <tr>
                            <td>XL</td>
                            <td>39-42</td>
                            <td>32-35</td>
                            <td>42-45</td>
                            <td>34</td>
                        </tr>
                        <tr>
                            <td>XXL</td>
                            <td>42-45</td>
                            <td>35-38</td>
                            <td>45-48</td>
                            <td>35</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="size-chart-note">
                <p><strong>How to Measure:</strong></p>
                <ul>
                    <li><strong>Chest/Bust:</strong> Measure around the fullest part</li>
                    <li><strong>Waist:</strong> Measure around the natural waistline</li>
                    <li><strong>Hips:</strong> Measure around the fullest part</li>
                    <li><strong>Sleeve:</strong> Measure from center back neck to wrist</li>
                </ul>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Close button
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    });
    
    // Click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    // Tab switching
    const sizeTabs = modal.querySelectorAll('.size-tab');
    const sizeCharts = modal.querySelectorAll('.size-chart-table');
    
    sizeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const gender = this.getAttribute('data-gender');
            
            sizeTabs.forEach(t => t.classList.remove('active'));
            sizeCharts.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`${gender}-chart`).classList.add('active');
        });
    });
}

function initializeWishlist(product) {
    const wishlistBtn = document.querySelector('.wishlist-btn');
    
    wishlistBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.style.color = '#e63946';
            showNotification('Added to wishlist!');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.style.color = '';
            showNotification('Removed from wishlist');
        }
    });
}

function initializeSocialShare(product) {
    const shareButtons = document.querySelectorAll('.share-btn');
    const productUrl = window.location.href;
    const productTitle = product.name;
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.getAttribute('data-platform');
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent(productTitle)}`;
                    break;
                case 'pinterest':
                    shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(productUrl)}&description=${encodeURIComponent(productTitle)}`;
                    break;
                case 'whatsapp':
                    shareUrl = `https://wa.me/?text=${encodeURIComponent(productTitle + ' ' + productUrl)}`;
                    break;
                case 'link':
                    navigator.clipboard.writeText(productUrl);
                    showNotification('Link copied to clipboard!');
                    return;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

function loadRelatedProducts(currentProductId) {
    const relatedContainer = document.getElementById('related-products');
    const allProducts = window.productsData || [];
    
    // Get 3 random products excluding current
    const relatedProducts = allProducts
        .filter(p => p.id !== currentProductId)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
    
    relatedContainer.innerHTML = relatedProducts.map(product => `
        <div class="related-product-card">
            <a href="product-detail.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p class="price">$${product.price.toFixed(2)}</p>
            </a>
        </div>
    `).join('');
}

function addProductToCart(product) {
    let cart = getCart();
    
    const existingIndex = cart.findIndex(item => 
        item.id === product.id && 
        item.color === product.color && 
        item.size === product.size &&
        item.gender === product.gender
    );
    
    if (existingIndex !== -1) {
        cart[existingIndex].quantity += product.quantity;
    } else {
        cart.push(product);
    }
    
    saveCart(cart);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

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
