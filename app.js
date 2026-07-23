/* ==========================================================================
   FORZA CAFE - CLIENT APPLICATION SCRIPT
   ========================================================================== */

// --- Global Application State ---
const AppState = {
    currentView: 'home',
    cart: [],
    selectedTable: null,
    bookedTables: ['t3', 't5'], // Pre-filled booked tables
    reviews: [
        { name: 'Kiran Kumar', rating: 5, date: '12 July 2026', comment: 'The Maharaja Chicken Burger is absolutely massive and tastes phenomenal. Best fast food joint in Kurnool!' },
        { name: 'Suhail Ahmed', rating: 5, date: '04 July 2026', comment: 'Hands down the best Peri Peri Wings in town. Fast delivery on Zomato, but dining at SV Complex is a vibe.' },
        { name: 'Nandini Reddy', rating: 4, date: '28 June 2026', comment: 'Loved their Double Cheese Margherita Pizza. Thin crust, loaded with quality cheese. Highly recommended.' },
        { name: 'Ravi Teja', rating: 5, date: '19 June 2026', comment: 'Green Apple Mojito is very refreshing. Great prices for the portion size!' },
        { name: 'Ayesha Khan', rating: 4, date: '10 June 2026', comment: 'Kitkat Waffle is super crunchy and rich in chocolate. Kids loved it. Will order again.' }
    ],
    activeReviewIndex: 0,
    reviewSliderInterval: null
};

// --- Comprehensive Menu Database ---
const MenuDatabase = [
    // 1. PIZZAS
    { id: 'margherita', name: 'Classic Margherita Pizza', description: 'Pure mozzarella cheese, fresh basil, and house tomato sauce on hand-tossed dough.', category: 'pizzas', veg: true, rating: 4.8, prices: { '7"': 280, '10"': 390 } },
    { id: 'double-cheese', name: 'Double Cheese Margherita', description: 'Double layer of mozzarella cheese with liquid cheddar cheese and fresh Italian herbs.', category: 'pizzas', veg: true, rating: 4.9, prices: { '7"': 310, '10"': 430 } },
    { id: 'veg-supreme', name: 'Veg Supreme Pizza', description: 'Capsicum, onions, sweet corn, juicy tomatoes, and sliced black olives.', category: 'pizzas', veg: true, rating: 4.6, prices: { '7"': 200, '10"': 320 } },
    { id: 'paneer-pizza', name: 'Paneer Pizza', description: 'Spicy marinated paneer cubes, green capsicum, and sliced red onions.', category: 'pizzas', veg: true, rating: 4.7, prices: { '7"': 210, '10"': 330 } },
    { id: 'tandoori-paneer', name: 'Tandoori Paneer Pizza', description: 'Clay-oven style tandoori paneer, red peppers, and green chilies.', category: 'pizzas', veg: true, rating: 4.7, prices: { '7"': 266, '10"': 380 } },
    { id: 'mushroom-corn', name: 'Mushroom and Corn Pizza', description: 'Sautéed button mushrooms, sweet golden corn, and garlic oil splash.', category: 'pizzas', veg: true, rating: 4.5, prices: { '7"': 335, '10"': 450 } },
    { id: 'mexican-pizza', name: 'Mexican Pizza', description: 'Spicy Mexican spice dust, jalapenos, sweet corn, and red onions.', category: 'pizzas', veg: true, rating: 4.4, prices: { '7"': 350, '10"': 470 } },
    { id: 'chicken-cheese', name: 'Chicken Cheese Pizza', description: 'Shredded herb-grilled chicken breast, mozzarella, and dynamic pizza sauce.', category: 'pizzas', veg: false, rating: 4.8, prices: { '7"': 230, '10"': 350 } },
    { id: 'chicken-bbq', name: 'Chicken Barbeque Pizza', description: 'Smoky hickory BBQ chicken cubes, red onions, and fresh coriander leaves.', category: 'pizzas', veg: false, rating: 4.7, prices: { '7"': 240, '10"': 360 } },
    { id: 'peri-peri-chicken', name: 'Peri Peri Chicken Pizza', description: 'Spicy bird\'s eye peri-peri chicken chunks, bell peppers, and red onions.', category: 'pizzas', veg: false, rating: 4.9, prices: { '7"': 293, '10"': 410 } },
    { id: 'tandoori-chicken', name: 'Tandoori Chicken Pizza', description: 'Tandoori masala-rubbed grilled chicken pieces, green chilies, and onions.', category: 'pizzas', veg: false, rating: 4.8, prices: { '7"': 300, '10"': 420 } },

    // 2. BURGERS & SANDWICHES
    { id: 'texas-burger', name: 'Texas Veg Cheese Burger', price: 133, description: 'Golden vegetable patty, sliced cheese, fresh lettuce, and Texas special burger sauce.', category: 'burgers', veg: true, rating: 4.6 },
    { id: 'crispy-paneer-burger', name: 'Crispy Paneer Burger', price: 295, description: 'Crisp fried paneer block patty, double cheese slice, and zesty jalapeño mayo.', category: 'burgers', veg: true, rating: 4.7 },
    { id: 'classic-chicken-burger', name: 'Classic Chicken Burger', price: 190, description: 'Crunchy chicken patty, tomatoes, onions, lettuce, and garlic cream sauce.', category: 'burgers', veg: false, rating: 4.7 },
    { id: 'bbq-chicken-burger', name: 'Barbecue Chicken Burger', price: 310, description: 'Char-grilled chicken breast, rich sweet-smoky BBQ glaze, and crispy onion rings.', category: 'burgers', veg: false, rating: 4.8 },
    { id: 'maharaja-chicken-burger', name: 'Maharaja Chicken Burger', price: 405, description: 'Double layered chicken breast patties, fried egg, double cheddar, and chef\'s secret dressing.', category: 'burgers', veg: false, rating: 5.0 },
    { id: 'roasted-veggies-sandwich', name: 'Roasted Veggies Sandwich', price: 280, description: 'Grilled zucchini, bell peppers, onions, and processed cheese in sourdough.', category: 'burgers', veg: true, rating: 4.4 },
    { id: 'grilled-chicken-sandwich', name: 'Grilled Chicken Sandwich', price: 239, description: 'Juicy chicken breast slices, custom herb spread, and mozzarella on sourdough.', category: 'burgers', veg: false, rating: 4.7 },
    { id: 'corn-cheese-sandwich', name: 'Corn & Cheese Sandwich', price: 180, description: 'Sweet corn kernels, gooey melted cheese, and red chili flakes.', category: 'burgers', veg: true, rating: 4.5 },

    // 3. STARTERS & WINGS
    { id: 'cheese-garlic-bread', name: 'Cheese Garlic Bread', price: 193, description: 'Toasted baguette slices topped with garlic-herb butter and bubbly mozzarella.', category: 'starters', veg: true, rating: 4.7 },
    { id: 'premium-garlic-bread', name: 'Garlic Cheese Bread (Premium)', price: 240, description: 'Baguette garlic bread loaded with green olives, jalapeños, and extra cheese.', category: 'starters', veg: true, rating: 4.8 },
    { id: 'crispy-wings', name: 'Crispy Chicken Wings (6 pcs)', price: 280, description: 'Deep-fried breaded crunchy chicken wings, seasoned with house spices.', category: 'starters', veg: false, rating: 4.7 },
    { id: 'peri-peri-wings', name: 'Peri Peri Chicken Wings (6 pcs)', price: 252, description: 'Hot and fiery wings tossed in traditional African peri-peri chili powder.', category: 'starters', veg: false, rating: 4.9 },
    { id: 'bbq-wings', name: 'Barbecue Chicken Wings (6 pcs)', price: 266, description: 'Juicy wings glazed in sticky, sweet, and tangy hickory barbecue sauce.', category: 'starters', veg: false, rating: 4.8 },
    { id: 'chicken-lollipop', name: 'Chicken Lollipop (5 pcs)', price: 320, description: 'Crispy seasoned chicken drummettes served with hot schezwan dip.', category: 'starters', veg: false, rating: 4.7 },
    { id: 'chicken-nuggets', name: 'Chicken Nuggets (8 pcs)', price: 233, description: 'Bite-sized tender breaded chicken breast cubes fried golden.', category: 'starters', veg: false, rating: 4.5 },
    { id: 'chicken-fingers', name: 'Chicken Fingers (6 pcs)', price: 295, description: 'Crispy breaded chicken breast strips served with honey-mustard dip.', category: 'starters', veg: false, rating: 4.6 },
    { id: 'french-fries', name: 'French Fries (Classic)', price: 120, description: 'Lightly salted golden potato shoestrings.', category: 'starters', veg: true, rating: 4.3 },
    { id: 'peri-peri-fries', name: 'Peri Peri Fries', price: 140, description: 'Shoestring fries dusted with hot and tangy peri-peri seasoning.', category: 'starters', veg: true, rating: 4.6 },
    { id: 'loaded-fries', name: 'Cheese Loaded Fries', price: 190, description: 'Golden fries topped with melted warm cheddar sauce and pickled jalapeños.', category: 'starters', veg: true, rating: 4.8 },

    // 4. MOMOS
    { id: 'veg-steamed-momos', name: 'Veg Steamed Momos (6 pcs)', price: 180, description: 'Steamed dumplings packed with minced fresh vegetables. Served with spicy garlic chutney.', category: 'momos', veg: true, rating: 4.5 },
    { id: 'veg-fried-momos', name: 'Veg Fried Momos (6 pcs)', price: 200, description: 'Crispy fried dumplings stuffed with spiced vegetables.', category: 'momos', veg: true, rating: 4.6 },
    { id: 'paneer-steamed-momos', name: 'Paneer Steamed Momos (6 pcs)', price: 220, description: 'Delicate steamed dumplings stuffed with spiced grated paneer and herbs.', category: 'momos', veg: true, rating: 4.7 },
    { id: 'paneer-fried-momos', name: 'Paneer Fried Momos (6 pcs)', price: 240, description: 'Crispy golden fried dumplings packed with savory paneer.', category: 'momos', veg: true, rating: 4.7 },
    { id: 'chicken-steamed-momos', name: 'Chicken Steamed Momos (6 pcs)', price: 250, description: 'Juicy steamed dumplings packed with seasoned chicken mince.', category: 'momos', veg: false, rating: 4.8 },
    { id: 'chicken-fried-momos', name: 'Chicken Fried Momos (6 pcs)', price: 280, description: 'Crispy fried dumplings stuffed with savory chicken filling.', category: 'momos', veg: false, rating: 4.8 },

    // 5. SHAKES & DRINKS
    { id: 'banana-mocha', name: 'Banana Mocha Shake', price: 140, description: 'Fresh espresso shot blended with ripe banana, milk, and dark chocolate ice cream.', category: 'drinks', veg: true, rating: 4.7 },
    { id: 'chocolate-shake', name: 'Chocolate Shake', price: 150, description: 'Thick, creamy blend of rich cocoa, chilled milk, and premium chocolate ice cream.', category: 'drinks', veg: true, rating: 4.5 },
    { id: 'oreo-shake', name: 'Oreo Shake', price: 160, description: 'Thick vanilla shake loaded with crushed Oreo cookies and chocolate syrup.', category: 'drinks', veg: true, rating: 4.8 },
    { id: 'kitkat-shake', name: 'Kitkat Shake', price: 170, description: 'Crispy Kitkat wafer bar blended with milk and chocolate fudge sauce.', category: 'drinks', veg: true, rating: 4.7 },
    { id: 'green-apple-mojito', name: 'Green Apple Mojito', price: 155, description: 'Zesty muddled lime, mint leaves, tart green apple syrup, and carbonated soda.', category: 'drinks', veg: true, rating: 4.8 },
    { id: 'mint-mojito', name: 'Classic Mint Mojito', price: 140, description: 'Refreshing lime wedges, crushed mint, sugar syrup, and fizzy soda water.', category: 'drinks', veg: true, rating: 4.6 },
    { id: 'blue-curacao', name: 'Blue Curacao Refresher', price: 140, description: 'Sweet blue orange peel syrup mixed with lemon juice, mint, and club soda.', category: 'drinks', veg: true, rating: 4.5 },
    { id: 'pista-shake', name: 'Green Rock Pista Shake', price: 155, description: 'Premium real pistachio nut ice cream blended smooth with cold milk.', category: 'drinks', veg: true, rating: 4.6 },
    { id: 'cold-coffee', name: 'Cold Coffee (Classic)', price: 130, description: 'Creamy iced milk whipped with custom roasted coffee powder.', category: 'drinks', veg: true, rating: 4.7 },
    { id: 'hazelnut-coffee', name: 'Hazelnut Cold Coffee', price: 160, description: 'Whipped cold coffee enriched with premium roasted hazelnut syrup.', category: 'drinks', veg: true, rating: 4.9 },

    // 6. WAFFLES & DESSERTS
    { id: 'brownie', name: 'Eggless Brownie', price: 180, description: 'Warm eggless dark chocolate fudge brownie drenched in warm chocolate syrup.', category: 'desserts', veg: true, rating: 4.7 },
    { id: 'kitkat-waffle', name: 'Kitkat Waffle', price: 210, description: 'Crispy hot waffle smothered in milk chocolate and topped with crushed Kitkat chunks.', category: 'desserts', veg: true, rating: 4.8 },
    { id: 'chocolate-waffle', name: 'Chocolate Waffle', price: 210, description: 'Golden bubble waffle drizzled with nutella spread and dark chocolate shavings.', category: 'desserts', veg: true, rating: 4.7 },
    { id: 'red-velvet-slice', name: 'Red Velvet Cake (Slice)', price: 160, description: 'Fluffy cocoa-infused red sponge cake layer filled with rich cream cheese frosting.', category: 'desserts', veg: true, rating: 4.8 },
    { id: 'blueberry-cheesecake', name: 'Blueberry Cheesecake (Slice)', price: 190, description: 'Baked rich cream cheese cake slice topped with zesty sweet blueberry compote.', category: 'desserts', veg: true, rating: 4.9 }
];

// --- Client-Side Router ---
const routes = {
    'home': renderHome,
    'menu': renderMenu,
    'story': renderStory,
    'booking': renderBooking,
    'contact': renderContact
};

function router() {
    let hash = window.location.hash.substring(1);
    if (!hash || !routes[hash]) {
        window.location.hash = 'home';
        return;
    }
    
    AppState.currentView = hash;
    const viewContainer = document.getElementById('app-view');
    
    // Add fade-out transition
    viewContainer.classList.add('fade-out');
    
    setTimeout(() => {
        // Clear previous intervals if any
        if (AppState.reviewSliderInterval) {
            clearInterval(AppState.reviewSliderInterval);
            AppState.reviewSliderInterval = null;
        }

        // Render target page
        viewContainer.innerHTML = routes[hash]();
        
        // Remove fade-out class to trigger fade-in
        viewContainer.classList.remove('fade-out');
        
        // Re-compile Lucide icons for the new HTML content
        lucide.createIcons();
        
        // Update header active links
        updateNavHighlight(hash);
        
        // Run page-specific scripting
        initPageScript(hash);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

function updateNavHighlight(activeHash) {
    // Desktop Nav
    const links = document.querySelectorAll('#desktop-navigation .nav-link');
    links.forEach(link => {
        const targetHash = link.getAttribute('href').substring(1);
        if (targetHash === activeHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile Nav
    const mobLinks = document.querySelectorAll('.mobile-nav-links .mobile-link');
    mobLinks.forEach(link => {
        const targetHash = link.getAttribute('href').substring(1);
        if (targetHash === activeHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Close Mobile Drawer on Navigation
    const mobPanel = document.getElementById('mobile-nav-panel');
    const mobToggle = document.getElementById('mobile-menu-toggle');
    if (mobPanel.classList.contains('active')) {
        mobPanel.classList.remove('active');
        mobToggle.classList.remove('active');
    }
}

// --- Page Initializers ---
function initPageScript(hash) {
    if (hash === 'home') {
        initHomeReviewSlider();
        initHomeTiltCards();
        initHomeForm();
    } else if (hash === 'menu') {
        initMenuFilters();
    } else if (hash === 'booking') {
        initBookingPage();
    } else if (hash === 'contact') {
        initContactForm();
    }
}

// --- 1. HOME PAGE VIEW ---
function renderHome() {
    // Calculate Average Rating
    const totalScore = AppState.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    const avgRating = (totalScore / AppState.reviews.length).toFixed(1);

    return `
        <section class="hero">
            <div class="hero-content">
                <span class="hero-tagline">Kurnool's Culinary Hotspot</span>
                <h1 class="hero-title">Fresh Flavors. <span>Cozy Vibes.</span> Memorable Experiences.</h1>
                <p class="hero-desc">Indulge in hand-tossed artisanal pizzas, giant double-patty chicken burgers, crisp wings, and gourmet desserts. Right here in Kurnool.</p>
                <div class="hero-ctas">
                    <a href="#menu" class="btn btn-gold">Explore the Menu</a>
                    <a href="#booking" class="btn btn-outline">Book a Table</a>
                </div>
            </div>
        </section>

        <!-- Ambient Gallery Section -->
        <section class="section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Visual Ambience</span>
                <h2 class="section-title">Step Inside Forza Cafe</h2>
            </div>
            
            <div class="ambient-image-showcase glass">
                <img src="assets/images/restaurant_ambient.png" alt="Forza Cafe Kurnool Ambient Luxury Interior" loading="lazy" />
                <div class="ambient-overlay-info">
                    <div class="ambient-text">
                        <h3>Flagship Outlet</h3>
                        <p><i data-lucide="map-pin" style="display:inline; width:14px; color:var(--color-primary);"></i> S.V. Complex, Kurnool</p>
                    </div>
                    <a href="#booking" class="btn btn-gold btn-sm">Reserve Lounge Spot</a>
                </div>
            </div>

            <!-- Signature Highlights in 3D perspective -->
            <div class="signature-grid">
                <div class="tilt-card-wrap">
                    <div class="signature-card glass" id="card-fresh">
                        <div class="sig-icon"><i data-lucide="chef-hat"></i></div>
                        <h4>Fresh Prep Only</h4>
                        <p>Our pizza dough is kneaded fresh daily in-house. We source real cheese and premium chicken fillets for the ultimate taste profile.</p>
                    </div>
                </div>
                <div class="tilt-card-wrap">
                    <div class="signature-card glass" id="card-delivery">
                        <div class="sig-icon"><i data-lucide="zap"></i></div>
                        <h4>Superfast Delivery</h4>
                        <p>Order seamlessly via Zomato. We pack food in insulated boxes to deliver sizzling pizzas and hot burgers directly to your doorstep.</p>
                    </div>
                </div>
                <div class="tilt-card-wrap">
                    <div class="signature-card glass" id="card-vibes">
                        <div class="sig-icon"><i data-lucide="sparkles"></i></div>
                        <h4>Premium Atmosphere</h4>
                        <p>Our cafe features cozy modern lighting, leather dining booths, high-speed WiFi, and a premium espresso bar. Perfect for hangout sessions.</p>
                    </div>
                </div>
            </div>

            <!-- Quick Metrics Row -->
            <div class="metrics-row">
                <div class="metric-card glass">
                    <div class="metric-number">4.8★</div>
                    <div class="metric-label">Customer Rating</div>
                </div>
                <div class="metric-card glass">
                    <div class="metric-number">15K+</div>
                    <div class="metric-label">Pizzas Handcrafted</div>
                </div>
                <div class="metric-card glass">
                    <div class="metric-number">1</div>
                    <div class="metric-label">Flagship Cafe</div>
                </div>
            </div>
        </section>

        <!-- Customer Reviews & Rating Center -->
        <section class="section reviews-section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Testimonials</span>
                <h2 class="section-title">What Our Guests Say</h2>
            </div>

            <div class="reviews-grid-layout">
                <!-- Average Rating summary card -->
                <div class="rating-summary-card glass">
                    <h3>Overall Rating</h3>
                    <div class="average-score" id="average-score-val">${avgRating}</div>
                    <div class="stars-row" id="average-stars-row">
                        ${generateStarsHTML(Math.round(avgRating))}
                    </div>
                    <div class="reviews-count-label" id="reviews-count-label">Based on ${AppState.reviews.length} local reviews</div>
                </div>

                <!-- Review slide container -->
                <div class="reviews-display-column">
                    <div class="reviews-slider-box glass" id="reviews-slider-container">
                        ${renderReviewSlides()}
                    </div>
                    <div class="review-nav-dots" id="reviews-slider-dots">
                        ${renderSliderDots()}
                    </div>
                </div>
            </div>

            <!-- Glassmorphic Form to write a review -->
            <div class="post-review-box glass">
                <h4>Share Your Experience</h4>
                <form id="write-review-form">
                    <div class="review-form-cols">
                        <div class="form-group">
                            <label for="rev-name">Your Name</label>
                            <input type="text" id="rev-name" class="form-input" placeholder="e.g. Ramesh Patel" required />
                        </div>
                        <div class="form-group">
                            <label>Your Rating</label>
                            <div class="rating-select-interactive" id="review-stars-selector">
                                <i class="star-interactive star-selector-item" data-value="1" data-lucide="star"></i>
                                <i class="star-interactive star-selector-item" data-value="2" data-lucide="star"></i>
                                <i class="star-interactive star-selector-item" data-value="3" data-lucide="star"></i>
                                <i class="star-interactive star-selector-item" data-value="4" data-lucide="star"></i>
                                <i class="star-interactive star-selector-item" data-value="5" data-lucide="star"></i>
                            </div>
                            <input type="hidden" id="rev-rating-value" value="5" />
                        </div>
                        <div class="form-group full-width">
                            <label for="rev-comment">Review Comments</label>
                            <textarea id="rev-comment" class="form-input" rows="4" placeholder="How was the food? Tell us about your favorites..." required></textarea>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-gold">Publish Review</button>
                </form>
            </div>
        </section>
    `;
}

function generateStarsHTML(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i data-lucide="star" style="fill:var(--color-primary)"></i>';
        } else {
            stars += '<i data-lucide="star"></i>';
        }
    }
    return stars;
}

function renderReviewSlides() {
    return AppState.reviews.map((rev, index) => `
        <div class="review-slide ${index === AppState.activeReviewIndex ? 'active' : ''}" data-index="${index}">
            <div class="slide-rating">
                ${generateStarsHTML(rev.rating)}
            </div>
            <p class="slide-content">"${rev.comment}"</p>
            <div class="slide-author">${rev.name} <span>- ${rev.date}</span></div>
        </div>
    `).join('');
}

function renderSliderDots() {
    return AppState.reviews.map((_, index) => `
        <span class="dot ${index === AppState.activeReviewIndex ? 'active' : ''}" data-dot-index="${index}"></span>
    `).join('');
}

function initHomeReviewSlider() {
    const slides = document.querySelectorAll('.review-slide');
    const dots = document.querySelectorAll('.dot');
    
    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        AppState.activeReviewIndex = index;
        
        const targetSlide = document.querySelector(`.review-slide[data-index="${index}"]`);
        const targetDot = document.querySelector(`.dot[data-dot-index="${index}"]`);
        
        if (targetSlide) targetSlide.classList.add('active');
        if (targetDot) targetDot.classList.add('active');
    }

    // Dynamic rotation every 5 seconds
    AppState.reviewSliderInterval = setInterval(() => {
        let nextIndex = (AppState.activeReviewIndex + 1) % AppState.reviews.length;
        showSlide(nextIndex);
    }, 5000);

    // Click dots to control
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(AppState.reviewSliderInterval);
            const index = parseInt(dot.getAttribute('data-dot-index'));
            showSlide(index);
        });
    });
}

function initHomeTiltCards() {
    const cards = document.querySelectorAll('.signature-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside element
            const y = e.clientY - rect.top;  // y coordinate inside element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (max 15 degrees)
            const rotateX = -(y - centerY) / 10;
            const rotateY = (x - centerX) / 10;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

function initHomeForm() {
    const form = document.getElementById('write-review-form');
    if (!form) return;

    // Star Selector interactivity
    const stars = document.querySelectorAll('.star-selector-item');
    const ratingInput = document.getElementById('rev-rating-value');

    stars.forEach(star => {
        // Initial set (mark 5 stars as selected by default)
        const val = parseInt(star.getAttribute('data-value'));
        if (val <= 5) star.classList.add('selected');

        star.addEventListener('mouseenter', () => {
            const hoverVal = parseInt(star.getAttribute('data-value'));
            stars.forEach(s => {
                const sVal = parseInt(s.getAttribute('data-value'));
                if (sVal <= hoverVal) s.classList.add('hovered');
                else s.classList.remove('hovered');
            });
        });

        star.addEventListener('mouseleave', () => {
            stars.forEach(s => s.classList.remove('hovered'));
        });

        star.addEventListener('click', () => {
            const clickVal = parseInt(star.getAttribute('data-value'));
            ratingInput.value = clickVal;
            stars.forEach(s => {
                const sVal = parseInt(s.getAttribute('data-value'));
                if (sVal <= clickVal) s.classList.add('selected');
                else s.classList.remove('selected');
            });
        });
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('rev-name').value;
        const comment = document.getElementById('rev-comment').value;
        const rating = parseInt(ratingInput.value);
        
        // Add to state
        const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
        const currentDate = new Date().toLocaleDateString('en-IN', dateOptions);
        
        AppState.reviews.unshift({
            name: name,
            rating: rating,
            date: currentDate,
            comment: comment
        });

        // Clear form
        form.reset();
        
        // Reset stars display to 5
        ratingInput.value = 5;
        stars.forEach(s => s.classList.add('selected'));

        // Alert user
        alert("Thank you! Your rating has been posted and added below.");

        // Refresh Route content to calculate average and render updated lists
        router();
    });
}

// --- 2. MENU PAGE VIEW ---
function renderMenu() {
    return `
        <section class="section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Gourmet Cuisines</span>
                <h2 class="section-title">Explore Our Premium Menu</h2>
            </div>

            <!-- Controls Panel -->
            <div class="menu-controls">
                <div class="menu-search-bar glass">
                    <i data-lucide="search"></i>
                    <input type="text" id="menu-search-input" class="form-input" placeholder="Search pizza, burger, momos, milkshakes..." />
                </div>
                
                <div class="menu-tabs">
                    <button class="menu-tab active" data-category="all">All Items</button>
                    <button class="menu-tab" data-category="pizzas">Pizzas 🍕</button>
                    <button class="menu-tab" data-category="burgers">Burgers & Sandwiches 🍔</button>
                    <button class="menu-tab" data-category="starters">Starters & Wings 🍗</button>
                    <button class="menu-tab" data-category="momos">Momos 🥟</button>
                    <button class="menu-tab" data-category="drinks">Drinks & Shakes 🥤</button>
                    <button class="menu-tab" data-category="desserts">Waffles & Cakes 🍰</button>
                </div>
            </div>

            <!-- Food Grid -->
            <div class="food-grid" id="menu-food-grid">
                <!-- Dynamically populated by state database -->
            </div>
        </section>
    `;
}

function initMenuFilters() {
    const searchInput = document.getElementById('menu-search-input');
    const tabs = document.querySelectorAll('.menu-tab');
    
    let activeCategory = 'all';
    let searchQuery = '';

    function filterAndRender() {
        const grid = document.getElementById('menu-food-grid');
        if (!grid) return;

        const filtered = MenuDatabase.filter(item => {
            const matchesCat = activeCategory === 'all' || item.category === activeCategory;
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  item.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="empty-cart-state" style="grid-column:1/-1; padding:60px 0;">
                    <i data-lucide="alert-circle" style="width:48px; height:48px; color:var(--color-primary)"></i>
                    <p>No menu items match your search.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        grid.innerHTML = filtered.map(item => {
            // Check if item has sizes or single price
            const isPizza = item.category === 'pizzas';
            const priceHTML = isPizza 
                ? `₹${item.prices['7"']} <span style="font-size:0.75rem; color:var(--color-text-muted);">onwards</span>`
                : `₹${item.price}`;

            const pizzaSizesControls = isPizza
                ? `
                <div class="pizza-sizes-row">
                    <button class="size-btn active" data-size='7"'>7"</button>
                    <button class="size-btn" data-size='10"'>10"</button>
                </div>
                `
                : '';

            const badgeClass = item.veg ? 'veg' : 'nonveg';
            const badgeText = item.veg ? 'Veg' : 'Non-Veg';

            return `
                <div class="food-card glass" data-item-id="${item.id}">
                    <div class="food-card-header">
                        <span class="food-badge ${badgeClass}">${badgeText}</span>
                        <span style="font-size:0.85rem; color:var(--color-primary); font-family:var(--font-heading); font-weight:700;"><i data-lucide="star" style="fill:var(--color-primary); width:12px; height:12px; display:inline; margin-top:-2px;"></i> ${item.rating}</span>
                    </div>
                    <h4>${item.name}</h4>
                    <p class="food-desc">${item.description}</p>
                    
                    ${pizzaSizesControls}

                    <div class="food-price-row">
                        <span class="food-price">${priceHTML}</span>
                        <button class="btn btn-gold btn-sm add-to-cart-action-btn" data-id="${item.id}">Add to Order</button>
                    </div>
                </div>
            `;
        }).join('');

        // Load Lucide Icons inside the grid
        lucide.createIcons();

        // Setup size buttons click listeners
        const cards = document.querySelectorAll('.food-card');
        cards.forEach(card => {
            const sizeBtns = card.querySelectorAll('.size-btn');
            sizeBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    sizeBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    // Update price display dynamically based on size clicked
                    const itemId = card.getAttribute('data-item-id');
                    const size = btn.getAttribute('data-size');
                    const menuItem = MenuDatabase.find(x => x.id === itemId);
                    const priceSpan = card.querySelector('.food-price');
                    if (menuItem && priceSpan) {
                        priceSpan.innerHTML = `₹${menuItem.prices[size]}`;
                    }
                });
            });

            // Add to cart click listeners
            const addBtn = card.querySelector('.add-to-cart-action-btn');
            addBtn.addEventListener('click', () => {
                const itemId = card.getAttribute('data-item-id');
                const isPizza = card.querySelector('.pizza-sizes-row');
                let selectedSize = null;
                if (isPizza) {
                    const activeSizeBtn = card.querySelector('.size-btn.active');
                    selectedSize = activeSizeBtn.getAttribute('data-size');
                }
                addToCart(itemId, selectedSize);
            });
        });
    }

    // Tabs clicks
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.getAttribute('data-category');
            filterAndRender();
        });
    });

    // Search query input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        filterAndRender();
    });

    // Initial render
    filterAndRender();
}

// --- 3. OUR STORY VIEW ---
function renderStory() {
    return `
        <section class="section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Our Heritage</span>
                <h2 class="section-title">The Story of Forza Cafe</h2>
            </div>

            <div class="story-layout">
                <!-- Block 1 -->
                <div class="story-block">
                    <div class="story-image">
                        <img src="assets/images/restaurant_ambient.png" alt="Forza Cafe interior" />
                    </div>
                    <div class="story-text">
                        <h3>Italian Heritage meets Indian Passion</h3>
                        <p>Established with a singular focus, Forza Cafe was born out of a desire to serve authentic, premium Italian-American fast food to the residents of Kurnool. We realized there was a gap between quick fast-food and premium gourmet dining.</p>
                        <p>We bridged that gap by engineering a kitchen system where pizzas are hand-stretched, sauces are seasoned from scratch, and burgers are stacked with grilled chicken breast fillets rather than dry processed patties.</p>
                    </div>
                </div>

                <!-- Block 2 -->
                <div class="story-block reverse">
                    <div class="story-image">
                        <!-- Procedural geometric graphics -->
                        <div style="background:radial-gradient(circle, #2e2612 0%, #0c0a06 100%); width:100%; height:100%; display:flex; align-items:center; justify-content:center; border:1px solid var(--border-color); border-radius:var(--border-radius-lg);">
                            <div style="text-align:center; padding:40px;">
                                <i data-lucide="shield-check" style="width:64px; height:64px; color:var(--color-primary); margin-bottom:16px;"></i>
                                <h4 style="font-family:var(--font-heading); font-size:1.6rem; color:#fff; margin-bottom:8px;">Chef's Quality Promise</h4>
                                <p style="font-size:0.95rem; color:var(--color-text-muted);">We stand by rigorous quality benchmarks. 100% real mozzarella, zero added MSG, and daily oil filtration checks.</p>
                            </div>
                        </div>
                    </div>
                    <div class="story-text">
                        <h3>Our Kitchen Philosophy</h3>
                        <p>We reject standard restaurant shortcuts. Our team believes that quick service should never compromise culinary integrity. Our gourmet pizzas are baked at 400°C for the perfect woodfired char texture, and our chocolate brownie dessert uses pure premium cocoa solids.</p>
                        <p>By blending state-of-the-art kitchen apparatus with local spices, we present a burger and dessert range that has earned a special place in the hearts of Kurnool food enthusiasts.</p>
                    </div>
                </div>
            </div>

            <!-- Timeline Section -->
            <div class="timeline-section">
                <div class="section-title-wrap">
                    <span class="section-subtitle">Milestones</span>
                    <h3 class="section-title" style="font-size:2rem;">Our Growth Journey</h3>
                </div>

                <div class="timeline">
                    <div class="timeline-item">
                        <div class="timeline-badge"></div>
                        <div class="timeline-content glass">
                            <div class="timeline-year">2022</div>
                            <h4>The Inception</h4>
                            <p>Launched our boutique cafe at S.V. Complex, Kurnool. Offering 10 signature pizzas and fresh mojitos.</p>
                        </div>
                    </div>
                    <div class="timeline-item">
                        <div class="timeline-badge"></div>
                        <div class="timeline-content glass">
                            <div class="timeline-year">2023</div>
                            <h4>Menu Expansion</h4>
                            <p>Introduced our premium burger line, chicken wings, steamed momos, and hot waffles to the catalog, becoming a local favorite.</p>
                        </div>
                    </div>
                    <div class="timeline-item">
                        <div class="timeline-badge"></div>
                        <div class="timeline-content glass">
                            <div class="timeline-year">2024</div>
                            <h4>Delivery Leadership</h4>
                            <p>Partnered with Zomato, rising to become one of Kurnool's highest-rated fast-food spots with thousands of happy home deliveries.</p>
                        </div>
                    </div>
                    <div class="timeline-item">
                        <div class="timeline-badge"></div>
                        <div class="timeline-content glass">
                            <div class="timeline-year">2026</div>
                            <h4>Digital Dining Innovation</h4>
                            <p>Pioneering the visual culinary space in Kurnool by launching our modern, custom visual table-booking seating map.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// --- 4. TABLE BOOKING (3D SEATING CHART) VIEW ---
function renderBooking() {
    return `
        <section class="section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Live Table Booking</span>
                <h2 class="section-title">Select Your Spot</h2>
            </div>

            <div class="booking-cols">
                <!-- Seating Visualizer Canvas -->
                <div class="booking-visualizer glass">
                    <div class="visualizer-header">
                        <h3>Interactive Café Seating Floor</h3>
                        <p>Hover and select an available table to book.</p>
                    </div>

                    <!-- 3D Seating Area Layout -->
                    <div class="cafe-3d-scene">
                        <div class="cafe-isometric-grid">
                            <div class="cafe-stage-wall">EXPRESSO BAR & COUNTER</div>
                            
                            <!-- 8 Cubes representing Tables -->
                            <div class="table-cube-3d" id="t1" data-table="Window Booth 1">
                                <div class="cube-face cube-top">T1</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t2" data-table="Window Booth 2">
                                <div class="cube-face cube-top">T2</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t3" data-table="Couples Bistro 3">
                                <div class="cube-face cube-top">T3</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t4" data-table="VIP Gold Lounge 4">
                                <div class="cube-face cube-top">T4</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t5" data-table="VIP Gold Lounge 5">
                                <div class="cube-face cube-top">T5</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t6" data-table="Family Banquet 6">
                                <div class="cube-face cube-top">T6</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t7" data-table="Standard Bistro 7">
                                <div class="cube-face cube-top">T7</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                            <div class="table-cube-3d" id="t8" data-table="Standard Bistro 8">
                                <div class="cube-face cube-top">T8</div>
                                <div class="cube-face cube-front"></div>
                                <div class="cube-face cube-side"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Seating Legend -->
                    <div class="seating-legend">
                        <div class="legend-item">
                            <span class="legend-color available"></span>
                            <span>Available</span>
                        </div>
                        <div class="legend-item">
                            <span class="legend-color selected"></span>
                            <span>Selected</span>
                        </div>
                        <div class="legend-item">
                            <span class="legend-color booked"></span>
                            <span>Booked / Reserved</span>
                        </div>
                    </div>
                </div>

                <!-- Reservation Form Box -->
                <div class="booking-form-side">
                    <div class="booking-form-box glass" id="booking-form-container">
                        <h3>Reservation Details</h3>
                        
                        <div class="selected-table-badge" id="booking-table-selection-badge">
                            No Table Selected. Please click a green table in the seating map.
                        </div>

                        <form id="cafe-table-booking-form">
                            <div class="form-group">
                                <label for="book-name">Full Name</label>
                                <input type="text" id="book-name" class="form-input" placeholder="e.g. Ramesh Patel" required disabled />
                            </div>
                            <div class="form-group">
                                <label for="book-phone">Phone Number</label>
                                <input type="tel" id="book-phone" class="form-input" placeholder="e.g. +91 98765 43210" required disabled />
                            </div>
                            <div class="form-group">
                                <label for="book-date">Date of Visit</label>
                                <input type="date" id="book-date" class="form-input" required disabled />
                            </div>
                            <div class="form-group">
                                <label for="book-time">Time Slot</label>
                                <select id="book-time" class="form-input" required disabled>
                                    <option value="" disabled selected>Select time slot</option>
                                    <option value="11:30 AM">11:30 AM - Lunch</option>
                                    <option value="1:00 PM">1:00 PM - Lunch</option>
                                    <option value="4:00 PM">4:00 PM - Hi-Tea</option>
                                    <option value="6:00 PM">6:00 PM - Dinner Session 1</option>
                                    <option value="7:30 PM">7:30 PM - Dinner Session 2 (Peak)</option>
                                    <option value="9:00 PM">9:00 PM - Late Dinner</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="book-guests">Number of Guests</label>
                                <input type="number" id="book-guests" class="form-input" min="1" max="10" placeholder="e.g. 2" required disabled />
                            </div>
                            <button type="submit" id="book-submit-btn" class="btn btn-gold" style="width: 100%; margin-top: 10px;" disabled>
                                Confirm Seating Reservation
                            </button>
                        </form>
                    </div>

                    <!-- Digital Receipt Container -->
                    <div class="receipt-wrapper" id="booking-receipt-container" style="display:none;">
                        <!-- Digital receipt card details will be rendered here dynamically -->
                    </div>
                </div>
            </div>
        </section>
    `;
}

function initBookingPage() {
    const cubes = document.querySelectorAll('.table-cube-3d');
    const badge = document.getElementById('booking-table-selection-badge');
    const form = document.getElementById('cafe-table-booking-form');
    const submitBtn = document.getElementById('book-submit-btn');
    
    const nameInput = document.getElementById('book-name');
    const phoneInput = document.getElementById('book-phone');
    const dateInput = document.getElementById('book-date');
    const timeSelect = document.getElementById('book-time');
    const guestsInput = document.getElementById('book-guests');

    // Set Min Date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    // Apply initial state classes (pre-booked vs available)
    cubes.forEach(cube => {
        const tableId = cube.getAttribute('id');
        if (AppState.bookedTables.includes(tableId)) {
            cube.classList.add('status-booked');
            cube.querySelector('.cube-top').innerHTML = "Booked";
        } else {
            cube.classList.add('status-available');
        }
        
        // Handle 3D Table clicks
        cube.addEventListener('click', () => {
            if (AppState.bookedTables.includes(tableId)) return; // Don't allow click on booked
            
            // Clear current selection
            cubes.forEach(c => c.classList.remove('status-selected'));
            
            // Set new selection
            cube.classList.add('status-selected');
            AppState.selectedTable = tableId;
            const tableName = cube.getAttribute('data-table');
            
            // Update badge info
            badge.innerHTML = `<i data-lucide="check" style="display:inline; width:16px; margin-top:-2px; color:var(--color-primary);"></i> Selected Spot: <strong>${tableName}</strong>`;
            lucide.createIcons();
            
            // Enable Form Inputs
            nameInput.removeAttribute('disabled');
            phoneInput.removeAttribute('disabled');
            dateInput.removeAttribute('disabled');
            timeSelect.removeAttribute('disabled');
            guestsInput.removeAttribute('disabled');
            submitBtn.removeAttribute('disabled');
        });
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!AppState.selectedTable) return;

        const name = nameInput.value;
        const phone = phoneInput.value;
        const date = dateInput.value;
        const time = timeSelect.value;
        const guests = guestsInput.value;
        const tableName = document.getElementById(AppState.selectedTable).getAttribute('data-table');

        // Block table in local state
        AppState.bookedTables.push(AppState.selectedTable);
        
        // Render digital receipt
        const receiptContainer = document.getElementById('booking-receipt-container');
        const formContainer = document.getElementById('booking-form-container');
        
        const bookingId = "FORZA-" + Math.floor(100000 + Math.random() * 900000);

        receiptContainer.innerHTML = `
            <div class="receipt-card glass">
                <div class="receipt-header">
                    <i data-lucide="ticket"></i>
                    <h4>Reservation Confirmed</h4>
                    <p>Booking ID: ${bookingId}</p>
                </div>
                <div class="receipt-body">
                    <div class="receipt-row">
                        <span>Reserved For</span>
                        <span>${name}</span>
                    </div>
                    <div class="receipt-row">
                        <span>Contact Phone</span>
                        <span>${phone}</span>
                    </div>
                    <div class="receipt-row">
                        <span>Selected Table</span>
                        <span>${tableName} (${AppState.selectedTable.toUpperCase()})</span>
                    </div>
                    <div class="receipt-row">
                        <span>Date of Visit</span>
                        <span>${date}</span>
                    </div>
                    <div class="receipt-row">
                        <span>Time Slot</span>
                        <span>${time}</span>
                    </div>
                    <div class="receipt-row">
                        <span>Total Guests</span>
                        <span>${guests} Persons</span>
                    </div>
                </div>
                <p style="font-size:0.85rem; color:var(--color-primary); margin-bottom:20px;"><i data-lucide="info" style="display:inline; width:12px; height:12px; margin-top:-2px;"></i> Show this card at the counter upon arrival.</p>
                <button class="btn btn-gold btn-sm" id="receipt-close-btn">Book Another Table</button>
            </div>
        `;
        
        lucide.createIcons();
        
        // Hide Form panel, show Receipt card
        formContainer.style.display = 'none';
        receiptContainer.style.display = 'block';

        // Add bounce animations to receipt
        receiptContainer.classList.add('view-transition');

        // Reset state
        AppState.selectedTable = null;

        // Hook close button on receipt
        document.getElementById('receipt-close-btn').addEventListener('click', () => {
            // Re-render Page
            router();
        });
    });
}

// --- 5. CONTACT & LOCATIONS VIEW ---
function renderContact() {
    return `
        <section class="section">
            <div class="section-title-wrap">
                <span class="section-subtitle">Location & Hours</span>
                <h2 class="section-title">Visit Our Outlet</h2>
            </div>

            <div class="contact-layout">
                <!-- Location Info Card list -->
                <div class="contact-info-cards">
                    <div class="outlet-contact-card glass">
                        <h4>S.V. Complex Outlet (Flagship)</h4>
                        <div class="contact-detail-item">
                            <i data-lucide="map-pin"></i>
                            <p>S.V. Complex, Bhagya Nagar, Kurnool, Andhra Pradesh 518004</p>
                        </div>
                        <div class="contact-detail-item">
                            <i data-lucide="phone"></i>
                            <p>+91 85182 23344</p>
                        </div>
                        <div class="contact-detail-item">
                            <i data-lucide="clock"></i>
                            <p>Mon - Sun: 11:00 AM - 11:00 PM</p>
                        </div>
                    </div>
                </div>

                <!-- Interactive Message Form -->
                <div class="contact-form-side glass">
                    <h3>Send Us Feedback</h3>
                    <form id="contact-feedback-form">
                        <div class="form-group">
                            <label for="contact-name">Your Name</label>
                            <input type="text" id="contact-name" class="form-input" placeholder="e.g. Sujata Rao" required />
                        </div>
                        <div class="form-group">
                            <label for="contact-email">Email Address</label>
                            <input type="email" id="contact-email" class="form-input" placeholder="e.g. sujata@gmail.com" required />
                        </div>
                        <div class="form-group">
                            <label for="contact-outlet">Outlet</label>
                            <select id="contact-outlet" class="form-input" required>
                                <option value="Bhagya Nagar" selected>S.V. Complex (Bhagya Nagar)</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="contact-message">Message Details</label>
                            <textarea id="contact-message" class="form-input" rows="4" placeholder="Share your suggestions, events inquiries, or critiques..." required></textarea>
                        </div>
                        <button type="submit" class="btn btn-gold" style="width:100%;">Send Secure Message</button>
                    </form>
                </div>
            </div>

            <!-- Stylized dark gold map canvas -->
            <div class="map-canvas-mockup">
                <div class="map-line-drawing"></div>
                <div class="map-ambient-grid">
                    <div class="map-mock-pin">
                        <i data-lucide="map-pin"></i>
                        <span>FORZA CAFE - S.V. COMPLEX</span>
                    </div>
                    <p style="font-family:var(--font-heading); color:var(--color-primary); z-index:5; font-weight:600;">Interactive Kurnool Navigation Guide</p>
                    <a href="https://www.google.com/maps/place/Forza+Cafe/@15.8333784,78.0369254,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb5e7c590ec7a57:0x47cbe93413c23373!8m2!3d15.8333733!4d78.0395003!16s%2Fg%2F11sgdjcvxj?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="z-index:5;">Open in Google Maps</a>
                </div>
            </div>
        </section>
    `;
}

function initContactForm() {
    const form = document.getElementById('contact-feedback-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you for your feedback! The Forza Cafe support team has received your message.");
        form.reset();
    });
}

// --- SHOPPING CART IMPLEMENTATION ---
function toggleCart() {
    const drawer = document.getElementById('cart-drawer-panel');
    const backdrop = document.getElementById('cart-drawer-backdrop');
    drawer.classList.toggle('active');
    backdrop.classList.toggle('active');
}

// Helper to match cart items matching id and size (handling null/undefined/empty string mismatches)
function isSameItem(item, id, size) {
    return item.id === id && (item.size === size || (!item.size && !size));
}

function addToCart(itemId, size = null) {
    const menuItem = MenuDatabase.find(x => x.id === itemId);
    if (!menuItem) return;

    // Determine final price based on selected size (if pizza)
    const finalPrice = size ? menuItem.prices[size] : menuItem.price;
    const displayName = size ? `${menuItem.name} (${size})` : menuItem.name;

    // Check if item already in cart
    const existing = AppState.cart.find(x => isSameItem(x, itemId, size));
    
    if (existing) {
        existing.qty += 1;
    } else {
        AppState.cart.push({
            id: itemId,
            name: displayName,
            price: finalPrice,
            size: size,
            qty: 1
        });
    }

    // Refresh UI & Open drawer to confirm
    updateCartCount();
    renderCartItems();
    toggleCart();
}

function removeFromCart(itemId, size = null) {
    AppState.cart = AppState.cart.filter(x => !isSameItem(x, itemId, size));
    updateCartCount();
    renderCartItems();
}

function updateCartQuantity(itemId, size, delta) {
    const item = AppState.cart.find(x => isSameItem(x, itemId, size));
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(itemId, size);
    } else {
        updateCartCount();
        renderCartItems();
    }
}

function updateCartCount() {
    const totalCount = AppState.cart.reduce((acc, item) => acc + item.qty, 0);
    document.getElementById('cart-badge-count').textContent = totalCount;
}

function renderCartItems() {
    const list = document.getElementById('cart-items-list');
    const footer = document.getElementById('cart-footer-details');

    if (AppState.cart.length === 0) {
        list.innerHTML = `
            <div class="empty-cart-state" id="empty-cart-message">
                <i data-lucide="shopping-cart" style="width:64px; height:64px; color:var(--border-color)"></i>
                <p>Your cart is empty.</p>
                <a href="#menu" class="btn btn-gold btn-sm" id="empty-cart-explore-btn">Explore Menu</a>
            </div>
        `;
        footer.style.display = 'none';
        
        // Setup listener for empty cart CTA
        const exploreBtn = document.getElementById('empty-cart-explore-btn');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                toggleCart();
            });
        }
        
        lucide.createIcons();
        return;
    }

    footer.style.display = 'block';
    
    // Render list
    list.innerHTML = AppState.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price * item.qty}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn dec-qty" data-id="${item.id}" data-size="${item.size || ''}">-</button>
                <span class="cart-item-qty">${item.qty}</span>
                <button class="qty-btn inc-qty" data-id="${item.id}" data-size="${item.size || ''}">+</button>
            </div>
        </div>
    `).join('');

    // Setup Quantity Listeners
    const decBtns = list.querySelectorAll('.dec-qty');
    const incBtns = list.querySelectorAll('.inc-qty');

    decBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const size = btn.getAttribute('data-size') || null;
            updateCartQuantity(id, size, -1);
        });
    });

    incBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const size = btn.getAttribute('data-size') || null;
            updateCartQuantity(id, size, 1);
        });
    });

    // Calculate Totals
    const subtotal = AppState.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const tax = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + tax;

    document.getElementById('cart-subtotal-val').textContent = `₹${subtotal}`;
    document.getElementById('cart-tax-val').textContent = `₹${tax}`;
    document.getElementById('cart-total-val').textContent = `₹${grandTotal}`;

    // Configure WhatsApp Checkout Message string
    const whatsappBtn = document.getElementById('checkout-whatsapp-btn');
    whatsappBtn.onclick = () => {
        let message = `*FORZA CAFE KURNOOL - NEW ORDER*\n`;
        message += `------------------------------------\n`;
        AppState.cart.forEach(item => {
            message += `• ${item.qty}x ${item.name} - ₹${item.price * item.qty}\n`;
        });
        message += `------------------------------------\n`;
        message += `*Subtotal:* ₹${subtotal}\n`;
        message += `*GST & Cafe Charges (5%):* ₹${tax}\n`;
        message += `*Grand Total:* *₹${grandTotal}*\n\n`;
        message += `Please confirm my order. Sent from your website.`;

        // Direct redirect using standard WhatsApp API
        const phone = '919999999999'; // Default placeholder outlet number
        window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`, '_blank');
    };
}

// --- Main App Initialization ---
function initApp() {
    // 1. Hook Header Cart Button
    const cartToggle = document.getElementById('cart-toggle-btn');
    const cartClose = document.getElementById('cart-close-btn');
    const cartBackdrop = document.getElementById('cart-drawer-backdrop');

    if (cartToggle) cartToggle.addEventListener('click', toggleCart);
    if (cartClose) cartClose.addEventListener('click', toggleCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', toggleCart);

    // 2. Hook Mobile Menu Hamburger Toggle
    const mobToggle = document.getElementById('mobile-menu-toggle');
    const mobPanel = document.getElementById('mobile-nav-panel');

    if (mobToggle && mobPanel) {
        mobToggle.addEventListener('click', () => {
            mobToggle.classList.toggle('active');
            mobPanel.classList.toggle('active');
        });
    }

    // 3. Router Event Handlers
    window.addEventListener('hashchange', router);
    window.addEventListener('load', () => {
        router();
        updateCartCount();
        renderCartItems();
    });
}

// Run Initializer
initApp();
