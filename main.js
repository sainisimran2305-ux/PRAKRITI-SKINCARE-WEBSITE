// Product Data
const products = [
    {
        id: 1,
        name: "Neem Face Wash",
        category: "Face Wash",
        price: 299,
        ingredients: ["Neem", "Turmeric", "Aloe Vera"],
        description: "A purifying face wash that clears impurities and prevents breakouts.",
        image: "neem_facewash.jpeg",
        benefits: "Anti-bacterial, soothing, and deep cleansing."
    },
    {
        id: 2,
        name: "Radiance Face Serum",
        category: "Face Serums",
        price: 599,
        ingredients: ["Vitamin C", "Hyaluronic Acid", "Papaya"],
        description: "Brightens skin tone and reduces dark spots for a natural glow.",
        image: "radiance_serum.jpeg",
        benefits: "Glow boost, hydration, anti-aging."
    },
    {
        id: 3,
        name: "Aloe Vera Gel",
        category: "Gels",
        price: 199,
        ingredients: ["Pure Aloe Vera", "Vitamin E"],
        description: "Multi-purpose soothing gel for face, body, and hair.",
        image: "aloe_vera_gel.jpeg",
        benefits: "Hydration, sunburn relief, hair softener."
    },
    {
        id: 4,
        name: "Sandalwood Moisturizer",
        category: "Moisturizers",
        price: 399,
        ingredients: ["Sandalwood", "Shea Butter", "Almond Oil"],
        description: "Deeply hydrates and nourishes the skin for a soft, supple feel.",
        image: "lifestyle_skincare.jpeg",
        benefits: "Deep hydration, soothing scent, non-greasy."
    },
    {
        id: 5,
        name: "Turmeric Face Mask",
        category: "Face Masks",
        price: 349,
        ingredients: ["Turmeric", "Kaolin Clay", "Honey"],
        description: "Detoxifies and brightens the skin for an instant glow.",
        image: "turmeric_root.jpeg",
        benefits: "Detoxification, brightening, anti-inflammatory."
    },
    {
        id: 6,
        name: "Walnut Face Scrub",
        category: "Face Scrubs",
        price: 249,
        ingredients: ["Walnut Shell", "Apricot Oil", "Honey"],
        description: "Gently exfoliates dead skin cells for a smooth complexion.",
        image: "papaya_bodyscrub.jpeg",
        benefits: "Exfoliation, smooth skin, removes blackheads."
    },
    {
        id: 7,
        name: "Lemon Body Wash",
        category: "Body Wash",
        price: 449,
        ingredients: ["Lemon Peel", "Ginger", "Coconut Oil"],
        description: "Refreshing body wash that energizes your senses and cleanses deeply.",
        image: "neem_facewash.jpeg",
        benefits: "Refreshing, deep cleansing, antibacterial."
    },
    {
        id: 8,
        name: "Papaya Body Scrub",
        category: "Body Scrubs",
        price: 349,
        ingredients: ["Papaya", "Sugar Crystals", "Honey"],
        description: "Exfoliates dead skin cells for smooth and soft skin.",
        image: "papaya_bodyscrub.jpeg",
        benefits: "Exfoliation, skin brightening, hydration."
    },
    {
        id: 9,
        name: "Onion Hair Oil",
        category: "Hair Oil",
        price: 449,
        ingredients: ["Red Onion", "Black Seed Oil", "Coconut Oil"],
        description: "Reduces hair fall and promotes hair growth.",
        image: "onion_hair_oil.jpeg",
        benefits: "Hair growth, scalp health, prevents breakage."
    },
    {
        id: 10,
        name: "Herbal Shampoo",
        category: "Shampoo",
        price: 499,
        ingredients: ["Hibiscus", "Shikakai", "Amla"],
        description: "Cleanses hair naturally without stripping away natural oils.",
        image: "coconut_oil.jpeg",
        benefits: "Gentle cleansing, hair strength, shine."
    },
    {
        id: 11,
        name: "Coconut Hair Mask",
        category: "Hair Mask",
        price: 549,
        ingredients: ["Coconut Milk", "Avocado", "Argan Oil"],
        description: "Intense conditioning for dry and damaged hair.",
        image: "aloe_vera_gel.jpeg",
        benefits: "Deep conditioning, frizz control, soft hair."
    },
    {
        id: 12,
        name: "Argan Hair Serum",
        category: "Hair Serums",
        price: 649,
        ingredients: ["Argan Oil", "Vitamin E", "Rosemary"],
        description: "Adds shine and protects hair from environmental damage.",
        image: "radiance_serum.jpeg",
        benefits: "Shine boost, heat protection, smooth finish."
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('prakriti_cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initFallingLeaves();
    updateCartCount();
    initChatbot();
    
    if (document.getElementById('product-grid')) {
        const savedFilter = localStorage.getItem('filter');
        if (savedFilter && window.location.pathname.includes('shop.html')) {
            filterProducts(savedFilter);
            localStorage.removeItem('filter');
            // Update active btn
            filterButtons.forEach(btn => {
                if (btn.dataset.category === savedFilter) {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                }
            });
        } else {
            // If on index, only show 4, if on shop show all
            if (window.location.pathname.includes('shop.html')) {
                renderProducts(products);
            } else {
                renderProducts(products.slice(0, 4));
            }
        }
    }

    if (document.getElementById('category-featured')) {
        renderFeaturedCategories();
    }

    if (document.getElementById('cart-items')) {
        renderCart();
    }

    // Category filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterProducts(category);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(term) || 
                p.category.toLowerCase().includes(term)
            );
            renderProducts(filtered);
        });
    }
});

// Falling Leaves Animation logic
function initFallingLeaves() {
    const container = document.getElementById('leaves-container');
    if (!container) return;

    const leafCount = 15;
    for (let i = 0; i < leafCount; i++) {
        createLeaf(container);
    }
}

function createLeaf(container) {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    
    // Randomize properties
    const startLeft = Math.random() * 100;
    const duration = 5 + Math.random() * 10;
    const delay = Math.random() * 5;
    const size = 15 + Math.random() * 15;
    
    leaf.style.left = `${startLeft}%`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.animationDelay = `${delay}s`;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size}px`;
    
    // Random rotation/flip
    if (Math.random() > 0.5) {
        leaf.style.transform = 'scaleX(-1)';
    }

    container.appendChild(leaf);
    
    // Remove and recreate after animation ends
    leaf.addEventListener('animationiteration', () => {
        leaf.style.left = `${Math.random() * 100}%`;
    });
}

// Render Featured Categories on Home
function renderFeaturedCategories() {
    const container = document.getElementById('category-featured');
    if (!container) return;

    const featuredCats = [
        { name: "Face Care", image: "neem_facewash.jpeg", cat: "Face Wash" },
        { name: "Body Care", image: "papaya_bodyscrub.jpeg", cat: "Body Wash" },
        { name: "Hair Care", image: "onion_hair_oil.jpeg", cat: "Hair Oil" },
        { name: "Serums", image: "radiance_serum.jpeg", cat: "Face Serums" }
    ];

    container.innerHTML = featuredCats.map(cat => `
        <div class="product-card">
            <a href="shop.html" onclick="localStorage.setItem('filter', '${cat.cat}')">
                <div class="product-image">
                    <img src="${cat.image}" alt="${cat.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${cat.name}</h3>
                </div>
            </a>
        </div>
    `).join('');
}

// Render Products
function renderProducts(productsToRender) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <a href="product-detail.html?id=${product.id}" style="text-decoration: none; color: inherit;">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">₹${product.price}</p>
                </div>
            </a>
            <div style="padding: 0 1.5rem 1.5rem;">
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

function saveCart() {
    localStorage.setItem('prakriti_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const counts = document.querySelectorAll('.cart-count');
    const total = cart.reduce((acc, item) => acc + item.quantity, 0);
    counts.forEach(el => el.textContent = total);
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center">Your cart is empty.</p>';
        totalEl.textContent = '0';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" width="50">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    totalEl.textContent = total;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

// Chatbot Integration
function initChatbot() {
    const chatbotHTML = `
        <div class="chatbot-widget">
            <div class="chatbot-container" id="chatbotContainer">
                <div class="chatbot-header">
                    <h3>Prakriti Assistant</h3>
                    <div class="chatbot-close" id="closeChatbot">
                        <i class="fas fa-times"></i>
                    </div>
                </div>
                <iframe
                    src="https://www.chatbase.co/chatbot-iframe/vIfGvSOfs2GouwKCy8Hha"
                    width="100%"
                    height="100%"
                    frameborder="0"
                    allow="microphone"
                    class="chatbot-iframe"
                ></iframe>
            </div>
            <button class="chatbot-button" id="toggleChatbot">
                <i class="fas fa-comment-dots"></i>
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    const toggleBtn = document.getElementById('toggleChatbot');
    const closeBtn = document.getElementById('closeChatbot');
    const container = document.getElementById('chatbotContainer');

    toggleBtn.addEventListener('click', () => {
        container.classList.toggle('active');
        if (container.classList.contains('active')) {
            toggleBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
        } else {
            toggleBtn.innerHTML = '<i class="fas fa-comment-dots"></i>';
        }
    });

    closeBtn.addEventListener('click', () => {
        container.classList.remove('active');
        toggleBtn.innerHTML = '<i class="fas fa-comment-dots"></i>';
    });
}
