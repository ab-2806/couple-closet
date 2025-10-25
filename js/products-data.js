// Product catalog data
const productsData = [
    {
        id: 'matching-tee-set',
        name: 'Matching Tee Set',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&h=1000&fit=crop'
        ],
        category: 'Casual',
        description: 'Perfect for everyday wear, these matching tees are made from premium cotton blend for ultimate comfort. Express your bond with style and comfort.',
        features: [
            '100% Premium Cotton',
            'Unisex Design',
            'Pre-shrunk fabric',
            'Reinforced collar and sleeves',
            'Machine washable'
        ],
        colors: ['#FFFFFF', '#000000', '#FF6B6B', '#4ECDC4', '#95E1D3'],
        colorNames: ['White', 'Black', 'Coral', 'Teal', 'Mint'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'travel-hoodie-duo',
        name: 'Travel Hoodie Duo',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop'
        ],
        category: 'Travel',
        description: 'Stay cozy on your adventures with these matching hoodies. Perfect for chilly evenings, travel days, or just lounging together.',
        features: [
            'Soft fleece lining',
            'Adjustable drawstring hood',
            'Kangaroo pocket',
            'Ribbed cuffs and hem',
            'Durable and warm'
        ],
        colors: ['#2C3E50', '#E74C3C', '#3498DB', '#95A5A6', '#34495E'],
        colorNames: ['Navy', 'Red', 'Blue', 'Gray', 'Charcoal'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'casual-combo',
        name: 'Casual Combo',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=1000&fit=crop'
        ],
        category: 'Casual',
        description: 'Versatile and stylish, this casual combo works for any occasion. From brunch dates to evening strolls, dress comfortably together.',
        features: [
            'Breathable fabric',
            'Relaxed fit',
            'Fade-resistant colors',
            'Easy care',
            'All-season wear'
        ],
        colors: ['#FFEAA7', '#DFE6E9', '#74B9FF', '#FD79A8', '#A29BFE'],
        colorNames: ['Yellow', 'Light Gray', 'Sky Blue', 'Pink', 'Lavender'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'summer-vibes-set',
        name: 'Summer Vibes Set',
        price: 54.99,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&h=1000&fit=crop'
        ],
        category: 'Summer',
        description: 'Light, breezy, and perfect for hot summer days. These matching outfits will keep you cool while looking hot together.',
        features: [
            'Lightweight cotton',
            'Moisture-wicking',
            'UV protection',
            'Quick-dry fabric',
            'Vibrant prints'
        ],
        colors: ['#FFD93D', '#6BCB77', '#4D96FF', '#FF6B9D', '#C780FA'],
        colorNames: ['Sunshine', 'Green', 'Ocean Blue', 'Watermelon', 'Purple'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'cozy-winter-pair',
        name: 'Cozy Winter Pair',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1483118714900-540cf339fd46?w=800&h=1000&fit=crop'
        ],
        category: 'Winter',
        description: 'Bundle up together in these ultra-cozy winter essentials. Stay warm and stylish during the coldest months.',
        features: [
            'Extra warm fleece',
            'Thermal lining',
            'Wind-resistant',
            'Soft inner fabric',
            'Perfect for layering'
        ],
        colors: ['#8B4513', '#2F4F4F', '#8B0000', '#000080', '#2C2C2C'],
        colorNames: ['Brown', 'Forest', 'Burgundy', 'Navy', 'Black'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'gym-duo',
        name: 'Gym Duo',
        price: 64.99,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=1000&fit=crop'
        ],
        category: 'Athletic',
        description: 'Workout together in style with these performance athletic sets. Designed for movement, comfort, and motivation.',
        features: [
            'Moisture-wicking technology',
            'Four-way stretch',
            'Anti-odor treatment',
            'Flatlock seams',
            'Reflective details'
        ],
        colors: ['#000000', '#1E90FF', '#FF1493', '#32CD32', '#FF4500'],
        colorNames: ['Black', 'Royal Blue', 'Hot Pink', 'Lime', 'Orange'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'date-night-collection',
        name: 'Date Night Collection',
        price: 69.99,
        image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1492447166138-50c3889fccb1?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&h=1000&fit=crop'
        ],
        category: 'Formal',
        description: 'Look stunning together on your special nights out. Elegant, sophisticated, and perfectly coordinated.',
        features: [
            'Premium fabric blend',
            'Tailored fit',
            'Wrinkle-resistant',
            'Elegant design',
            'Special occasion ready'
        ],
        colors: ['#000000', '#800020', '#191970', '#2F4F4F', '#FFFFFF'],
        colorNames: ['Black', 'Burgundy', 'Midnight Blue', 'Slate', 'White'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'adventure-pack',
        name: 'Adventure Pack',
        price: 74.99,
        image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=1000&fit=crop'
        ],
        category: 'Outdoor',
        description: 'Built for adventure-loving couples. Durable, functional, and stylish for all your outdoor escapades.',
        features: [
            'Water-resistant',
            'Durable construction',
            'Multiple pockets',
            'Breathable fabric',
            'Adventure-ready'
        ],
        colors: ['#556B2F', '#8B4513', '#2F4F4F', '#696969', '#000000'],
        colorNames: ['Olive', 'Tan', 'Teal', 'Gray', 'Black'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    },
    {
        id: 'weekend-warriors',
        name: 'Weekend Warriors',
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=1000&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1529244408377-3cd0593c38ce?w=800&h=1000&fit=crop',
            'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=800&h=1000&fit=crop'
        ],
        category: 'Casual',
        description: 'Perfect for those lazy weekend vibes. Comfortable, relaxed, and effortlessly coordinated for your days off.',
        features: [
            'Super soft fabric',
            'Relaxed fit',
            'Perfect for lounging',
            'Easy maintenance',
            'Versatile style'
        ],
        colors: ['#E8E8E8', '#B0C4DE', '#FFB6C1', '#98D8C8', '#F7DC6F'],
        colorNames: ['Light Gray', 'Steel Blue', 'Light Pink', 'Aqua', 'Pale Yellow'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        genders: ['him', 'her']
    }
];

// Make data globally available
window.productsData = productsData;
