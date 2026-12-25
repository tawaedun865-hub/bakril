/**
 * MAISON BAKRI — LUXURY READY-TO-WEAR & HAUTE COUTURE ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. DATA: CURATED LUXURY PRODUCT CATALOG
  // ==========================================
  const PRODUCTS = [
    {
      id: 'bakri-01',
      title: 'The Obsidian Silk Tuxedo',
      category: 'menswear',
      categoryLabel: 'Tailored Menswear',
      priceUSD: 3850,
      tag: 'Couture Edition',
      fabric: '100% Como Silk & Virgin Wool',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
      description: 'Hand-tailored in our Milan salon. Features sculpted silk-satin peak lapels, horn buttons, and breathable Bemberg cupro lining for supreme red-carpet poise.',
      sizes: ['46 IT / 36 US', '48 IT / 38 US', '50 IT / 40 US', '52 IT / 42 US', 'Bespoke Fitting'],
      specs: ['Origin: Milan, Italy', 'Dry Clean Only by Specialist', 'Includes Signature Velvet Hanger & Garment Bag']
    },
    {
      id: 'bakri-02',
      title: 'Astral Draped Velvet Gala Gown',
      category: 'womenswear',
      categoryLabel: 'Haute Couture',
      priceUSD: 4600,
      tag: 'Runway Piece',
      fabric: 'Mulberry Silk Velvet & Chiffon',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      description: 'An architectural silhouette sculpted with liquid midnight-noir velvet. Features an asymmetric shoulder drape and hand-stitched internal corset support.',
      sizes: ['FR 34 / US 2', 'FR 36 / US 4', 'FR 38 / US 6', 'FR 40 / US 8', 'Made-to-Measure'],
      specs: ['Origin: Paris Atelier', 'Hand-applied crystal micro-embroidery', 'Complimentary White-Glove Pressing']
    },
    {
      id: 'bakri-03',
      title: 'Loro Piana Cashmere Double Overcoat',
      category: 'cashmere',
      categoryLabel: 'Silk & Cashmere',
      priceUSD: 5200,
      tag: 'Heirloom Release',
      fabric: '100% 14-Micron Unspun Cashmere',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1000&auto=format&fit=crop',
      description: 'Featherweight yet exceptionally insulating double-faced cashmere overcoat. Tailored with unlined drop shoulders and a removable genuine shearling collar.',
      sizes: ['S / 48 IT', 'M / 50 IT', 'L / 52 IT', 'XL / 54 IT'],
      specs: ['Origin: Biella, Italy', 'Hand-buffed Buffalo Horn Buttons', 'Rain & Stain Repellent Storm System®']
    },
    {
      id: 'bakri-04',
      title: 'Aurelia Chantilly Lace & Silk Gown',
      category: 'couture',
      categoryLabel: 'Haute Couture',
      priceUSD: 6400,
      tag: 'Limited Numbered 1 of 25',
      fabric: 'French Chantilly Lace & Organza',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
      description: 'Intricately constructed with over 80 hours of hand-appliqué lace upon ethereal layers of silk organza. Designed for royal galas and premiere events.',
      sizes: ['FR 36 / US 4', 'FR 38 / US 6', 'FR 40 / US 8', 'Bespoke Bridal / Gala'],
      specs: ['Numbered Certificate of Authenticity', 'Private Fitting with Master Draper Included', 'Archival Keepsake Box']
    },
    {
      id: 'bakri-05',
      title: 'The Grand Savile Double-Breasted Suit',
      category: 'menswear',
      categoryLabel: 'Tailored Menswear',
      priceUSD: 3400,
      tag: 'Signature Cut',
      fabric: 'Super 180s Tasmanian Merino Wool',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      description: 'Timeless 6x2 double-breasted silhouette with broad peak lapels and roped shoulder construction. Woven from ultra-fine Super 180s wool for a fluid drape.',
      sizes: ['46 IT', '48 IT', '50 IT', '52 IT', '54 IT'],
      specs: ['Origin: London / Milan Studio', 'Full Canvas Construction', 'Hand-sewn Milanese Lapel Buttonhole']
    },
    {
      id: 'bakri-06',
      title: 'The Sovereign Calfskin Weekender & Bag',
      category: 'accessories',
      categoryLabel: 'Leather & Accessories',
      priceUSD: 2850,
      tag: 'Artisanal Leather',
      fabric: 'Full-Grain Tuscan Box Calfskin',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
      description: 'Handcrafted in Florence using vegetable-tanned full-grain calf leather. Accented with 24k champagne-gold plated solid brass hardware and suede lining.',
      sizes: ['One Size (48cm x 28cm x 24cm)'],
      specs: ['Origin: Florence, Italy', 'Hand-painted Edge Dyeing', 'Complimentary Hot-Stamped Monogramming']
    },
    {
      id: 'bakri-07',
      title: 'Sculpted Cashmere & Silk Turtleneck',
      category: 'cashmere',
      categoryLabel: 'Silk & Cashmere',
      priceUSD: 1650,
      tag: 'Essential Luxury',
      fabric: '70% Mongolian Cashmere, 30% Silk',
      image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
      description: 'Ultra-soft 18-gauge knit combining fine cashmere warmth with luminous silk sheen. Tailored with seamless Japanese 3D whole-garment knitting technique.',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      specs: ['Origin: Biella, Italy', 'Seamless Ergonomic Fit', 'Cedar Storage Pouch Included']
    },
    {
      id: 'bakri-08',
      title: 'Artisanal Patina Leather Chelsea Boot',
      category: 'accessories',
      categoryLabel: 'Leather & Accessories',
      priceUSD: 1890,
      tag: 'Hand-Welted',
      fabric: 'French Museum Calf Leather',
      image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1000&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      description: 'Goodyear welted by master cordwainers with over 200 individual craft steps. Hand-applied antique museum patina creates an incomparable depth of color.',
      sizes: ['EU 40 / US 7', 'EU 41 / US 8', 'EU 42 / US 9', 'EU 43 / US 10', 'EU 44 / US 11'],
      specs: ['Origin: Northamptonshire & Milan', 'Beveled Hand-Shaved Leather Soles', 'Bespoke Wooden Shoe Trees Included']
    }
  ];

  // Runway Looks for Lookbook Gallery Modal
  const RUNWAY_LOOKS = [
    {
      title: 'Look 01: The Midnight Velvet Tuxedo',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
      desc: 'Autumn/Winter Défilé Privé Paris'
    },
    {
      title: 'Look 02: Draped Chantilly Organza Gown',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
      desc: 'Salons de Haute Couture Place Vendôme'
    },
    {
      title: 'Look 03: Double-Breasted Vicuña Coat',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop',
      desc: 'Milan Fashion Week Sovereign Showcase'
    },
    {
      title: 'Look 04: Pure Silk Crepe Kimono Robe',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
      desc: 'Exclusive Private Salon Presentation'
    },
    {
      title: 'Look 05: Sculpted Monogram Evening Cape',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop',
      desc: 'Palais Royal Retrospective'
    },
    {
      title: 'Look 06: Florentine Box Calfskin Accents',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
      desc: 'Artisanal Heritage Exhibition'
    }
  ];

  // Currency Exchange Rates
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1.0, decimals: 0 },
    EUR: { symbol: '€', rate: 0.92, decimals: 0 },
    GBP: { symbol: '£', rate: 0.79, decimals: 0 },
    AED: { symbol: 'AED ', rate: 3.67, decimals: 0 }
  };

  // ==========================================
  // 2. STATE MANAGEMENT
  // ==========================================
  let currentCurrency = 'USD';
  let activeCategory = 'all';
  let searchQuery = '';
  let cart = [];
  let wishlist = new Set();
  let selectedSizeForModal = '';
  let pendingCheckout = false;

  // DOM Elements
  const productsGrid = document.getElementById('productsGrid');
  const filterTabs = document.getElementById('filterTabs');
  const currencySelect = document.getElementById('currencySelect');
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartCountBadge = document.getElementById('cartCount');
  const cartDrawerCount = document.getElementById('cartDrawerCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartTotalEl = document.getElementById('cartTotal');
  const wishlistToggleBtn = document.getElementById('wishlistToggleBtn');
  const wishlistCountBadge = document.getElementById('wishlistCount');
  const wishlistModal = document.getElementById('wishlistModal');
  const wishlistOverlay = document.getElementById('wishlistOverlay');
  const closeWishlistBtn = document.getElementById('closeWishlistBtn');
  const wishlistItemsGrid = document.getElementById('wishlistItemsGrid');
  const quickViewModal = document.getElementById('quickViewModal');
  const quickViewOverlay = document.getElementById('quickViewOverlay');
  const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
  const quickViewContent = document.getElementById('quickViewContent');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchOverlayBar = document.getElementById('searchOverlayBar');
  const searchInput = document.getElementById('searchInput');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const mobileMenuOpen = document.getElementById('mobileMenuOpen');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const appointmentForm = document.getElementById('appointmentForm');
  const newsletterForm = document.getElementById('newsletterForm');
  const openLookbookModalBtn = document.getElementById('openLookbookModalBtn');
  const runwayGalleryModal = document.getElementById('runwayGalleryModal');
  const runwayOverlay = document.getElementById('runwayOverlay');
  const closeRunwayBtn = document.getElementById('closeRunwayBtn');
  const runwayGalleryGrid = document.getElementById('runwayGalleryGrid');

  // Checkout Dialog Elements
  const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutOverlay = document.getElementById('checkoutOverlay');
  const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
  const finishCheckoutBtn = document.getElementById('finishCheckoutBtn');
  const viewOrdersInSalonBtn = document.getElementById('viewOrdersInSalonBtn');
  const checkoutFormView = document.getElementById('checkoutFormView');
  const checkoutReceiptView = document.getElementById('checkoutReceiptView');
  const bespokeOrderForm = document.getElementById('bespokeOrderForm');
  const checkoutAvatar = document.getElementById('checkoutAvatar');
  const checkoutName = document.getElementById('checkoutName');
  const checkoutTier = document.getElementById('checkoutTier');
  const checkoutEmail = document.getElementById('checkoutEmail');
  const shippingAddress = document.getElementById('shippingAddress');
  const shippingCity = document.getElementById('shippingCity');
  const shippingCountry = document.getElementById('shippingCountry');
  const shippingPhone = document.getElementById('shippingPhone');
  const shippingNotes = document.getElementById('shippingNotes');
  const checkoutGiftBox = document.getElementById('checkoutGiftBox');
  const checkoutGiftMessage = document.getElementById('checkoutGiftMessage');
  const checkoutItemsList = document.getElementById('checkoutItemsList');
  const checkoutSubtotal = document.getElementById('checkoutSubtotal');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const authorizeOrderBtn = document.getElementById('authorizeOrderBtn');
  const orderNumberCode = document.getElementById('orderNumberCode');
  const receiptClientName = document.getElementById('receiptClientName');
  const receiptDestination = document.getElementById('receiptDestination');
  const receiptPaymentMethod = document.getElementById('receiptPaymentMethod');
  const receiptTotal = document.getElementById('receiptTotal');
  const authGateBanner = document.getElementById('authGateBanner');
  const modalOrdersSection = document.getElementById('modalOrdersSection');
  const modalOrdersList = document.getElementById('modalOrdersList');
  const modalOrdersCountLabel = document.getElementById('modalOrdersCountLabel');

  const toastContainer = document.getElementById('toastContainer');
  const header = document.getElementById('header');

  // Private Client Account & Salon Modal Elements
  const accountToggleBtn = document.getElementById('accountToggleBtn');
  const accountModal = document.getElementById('accountModal');
  const accountOverlay = document.getElementById('accountOverlay');
  const closeAccountBtn = document.getElementById('closeAccountBtn');
  const accountIconWrapper = document.getElementById('accountIconWrapper');
  const accountVipDot = document.getElementById('accountVipDot');

  const modalClientDashboard = document.getElementById('modalClientDashboard');
  const modalGuestAuth = document.getElementById('modalGuestAuth');
  const modalTabSignInBtn = document.getElementById('modalTabSignInBtn');
  const modalTabSignUpBtn = document.getElementById('modalTabSignUpBtn');
  const modalSignInPanel = document.getElementById('modalSignInPanel');
  const modalSignUpPanel = document.getElementById('modalSignUpPanel');
  const modalForgotPanel = document.getElementById('modalForgotPanel');
  const modalAuthTitle = document.getElementById('modalAuthTitle');
  const modalAuthSubtitle = document.getElementById('modalAuthSubtitle');
  const modalDemoBanner = document.getElementById('modalDemoBanner');
  const modalQuickDemoBtn = document.getElementById('modalQuickDemoBtn');

  const modalSignInForm = document.getElementById('modalSignInForm');
  const modalSignUpForm = document.getElementById('modalSignUpForm');
  const modalForgotForm = document.getElementById('modalForgotForm');
  const modalLoginEmail = document.getElementById('modalLoginEmail');
  const modalLoginPassword = document.getElementById('modalLoginPassword');
  const modalLoginPasswordToggle = document.getElementById('modalLoginPasswordToggle');
  const modalRegPassword = document.getElementById('modalRegPassword');
  const modalRegPasswordToggle = document.getElementById('modalRegPasswordToggle');
  const modalPwdMeterFill = document.getElementById('modalPwdMeterFill');
  const modalPwdMeterLabel = document.getElementById('modalPwdMeterLabel');
  const modalLogoutBtn = document.getElementById('modalLogoutBtn');

  // ==========================================
  // 3. UTILITY FUNCTIONS
  // ==========================================
  function formatPrice(amountUSD) {
    const curr = CURRENCIES[currentCurrency];
    const converted = amountUSD * curr.rate;
    const formatted = converted.toLocaleString('en-US', {
      maximumFractionDigits: curr.decimals,
      minimumFractionDigits: curr.decimals
    });
    return `${curr.symbol}${formatted}`;
  }

  function showToast(message, icon = 'check-circle') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i data-lucide="${icon}" style="color: var(--color-gold); width: 18px; height: 18px;"></i>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // ==========================================
  // 4. RENDERING FUNCTIONS
  // ==========================================
  function renderProducts() {
    let filtered = PRODUCTS.filter(product => {
      const matchesCat = (activeCategory === 'all') || (product.category === activeCategory);
      const matchesSearch = searchQuery === '' || 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--color-text-dim);">
          <i data-lucide="search" style="width: 42px; height: 42px; color: var(--color-gold); margin-bottom: 1rem;"></i>
          <h3 style="font-family: var(--font-serif); color: #fff; margin-bottom: 0.5rem;">No Bespoke Pieces Found</h3>
          <p style="font-size: 0.9rem;">Try adjusting your category filter or search query.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    productsGrid.innerHTML = filtered.map(product => {
      const isFav = wishlist.has(product.id);
      return `
        <div class="product-card" data-id="${product.id}">
          <div class="product-image-box">
            <span class="product-tag-badge">${product.tag}</span>
            <button class="product-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${product.id}" aria-label="Save to Wishlist">
              <i data-lucide="heart" ${isFav ? 'fill="#e04f5f"' : ''}></i>
            </button>
            <img src="${product.image}" alt="${product.title}" class="product-img-primary" loading="lazy">
            <img src="${product.hoverImage}" alt="${product.title} Alternate View" class="product-img-hover" loading="lazy">
            <div class="product-quickview-overlay">
              <button class="btn btn-primary btn-block quick-view-btn" data-quickview-id="${product.id}">
                EXPLORE SILHOUETTE
              </button>
            </div>
          </div>
          <div class="product-details">
            <span class="product-category">${product.categoryLabel}</span>
            <h3 class="product-title">${product.title}</h3>
            <span class="product-fabric-tag">${product.fabric}</span>
            <div class="product-price-row">
              <span class="product-price">${formatPrice(product.priceUSD)}</span>
              <button class="btn btn-outline direct-add-btn" data-add-id="${product.id}" style="padding: 0.4rem 0.9rem; font-size: 0.65rem;">
                + BAG
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    lucide.createIcons();
  }

  function renderCart() {
    cartCountBadge.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    cartDrawerCount.textContent = `(${cart.reduce((total, item) => total + item.quantity, 0)})`;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty-message">
          <i data-lucide="shopping-bag"></i>
          <h4 style="font-family: var(--font-serif); color: #fff; margin-bottom: 0.5rem; font-size: 1.2rem;">Your Bag is Empty</h4>
          <p style="font-size: 0.85rem; line-height: 1.6;">Explore our Autumn/Winter haute couture collection to begin your curation.</p>
        </div>
      `;
      cartSubtotalEl.textContent = formatPrice(0);
      cartTotalEl.textContent = formatPrice(0);
      lucide.createIcons();
      return;
    }

    const subtotalUSD = cart.reduce((sum, item) => sum + (item.product.priceUSD * item.quantity), 0);
    cartSubtotalEl.textContent = formatPrice(subtotalUSD);
    cartTotalEl.textContent = formatPrice(subtotalUSD);

    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item-card">
        <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
        <div class="cart-item-info">
          <h4 class="cart-item-name">${item.product.title}</h4>
          <span class="cart-item-variant">Size: ${item.size} • ${item.product.fabric.split('&')[0]}</span>
          <span class="cart-item-price">${formatPrice(item.product.priceUSD * item.quantity)}</span>
          <div class="cart-item-ctrls">
            <div class="qty-stepper">
              <button class="qty-btn dec-qty" data-cart-id="${item.id}">-</button>
              <span class="qty-display">${item.quantity}</span>
              <button class="qty-btn inc-qty" data-cart-id="${item.id}">+</button>
            </div>
            <button class="remove-item-btn" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    lucide.createIcons();
  }

  function renderWishlist() {
    wishlistCountBadge.textContent = wishlist.size;

    if (wishlist.size === 0) {
      wishlistItemsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: var(--color-text-dim);">
          <i data-lucide="heart" style="width: 40px; height: 40px; color: var(--color-gold-dark); margin-bottom: 1rem;"></i>
          <h4 style="font-family: var(--font-serif); color: #fff; margin-bottom: 0.5rem;">Your Wishlist is Empty</h4>
          <p style="font-size: 0.85rem;">Click the heart icon on any piece to save it to your private portfolio.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    const savedProducts = PRODUCTS.filter(p => wishlist.has(p.id));
    wishlistItemsGrid.innerHTML = savedProducts.map(product => `
      <div class="product-card">
        <div class="product-image-box" style="height: 280px;">
          <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-details" style="padding: 1rem;">
          <h4 class="product-title" style="font-size: 1rem;">${product.title}</h4>
          <div class="product-price-row">
            <span class="product-price" style="font-size: 0.9rem;">${formatPrice(product.priceUSD)}</span>
            <button class="btn btn-gold wishlist-to-bag-btn" data-product-id="${product.id}" style="padding: 0.35rem 0.7rem; font-size: 0.65rem;">
              MOVE TO BAG
            </button>
          </div>
        </div>
      </div>
    `).join('');

    lucide.createIcons();
  }

  function renderRunwayGallery() {
    runwayGalleryGrid.innerHTML = RUNWAY_LOOKS.map(look => `
      <div class="runway-item">
        <img src="${look.image}" alt="${look.title}" loading="lazy">
        <div class="runway-caption">
          <strong>${look.title}</strong>
          <p style="color: var(--color-gold-bright); font-size: 0.72rem;">${look.desc}</p>
        </div>
      </div>
    `).join('');
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    selectedSizeForModal = product.sizes[0];

    quickViewContent.innerHTML = `
      <div class="qv-gallery">
        <img src="${product.image}" alt="${product.title}">
      </div>
      <div class="qv-details">
        <span class="section-kicker">${product.categoryLabel} • ${product.tag}</span>
        <h2 class="qv-title">${product.title}</h2>
        <div class="qv-price">${formatPrice(product.priceUSD)}</div>
        <p class="qv-description">${product.description}</p>

        <div class="qv-options-group">
          <label class="qv-option-label">Select Tailoring Size / Fit:</label>
          <div class="size-pill-group">
            ${product.sizes.map((sz, idx) => `
              <button class="size-pill ${idx === 0 ? 'selected' : ''}" data-size="${sz}">${sz}</button>
            `).join('')}
          </div>
        </div>

        <div style="display: flex; gap: 1rem; margin-top: 1rem;">
          <button class="btn btn-primary btn-block" id="qvAddToBagBtn" data-product-id="${product.id}">
            ACQUIRE PIECE & ADD TO BAG
          </button>
        </div>

        <div class="qv-specs-list">
          <div><strong style="color: var(--color-pearl);">Fabric:</strong> ${product.fabric}</div>
          ${product.specs.map(spec => `<div>✦ ${spec}</div>`).join('')}
        </div>
      </div>
    `;

    // Size Selection listener
    const sizePills = quickViewContent.querySelectorAll('.size-pill');
    sizePills.forEach(pill => {
      pill.addEventListener('click', () => {
        sizePills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        selectedSizeForModal = pill.getAttribute('data-size');
      });
    });

    // Add to bag listener in modal
    const qvAddBtn = quickViewContent.querySelector('#qvAddToBagBtn');
    qvAddBtn.addEventListener('click', () => {
      addToCart(product, selectedSizeForModal);
      quickViewModal.classList.remove('active');
    });

    quickViewModal.classList.add('active');
  }

  // ==========================================
  // 5. CART & WISHLIST ACTIONS
  // ==========================================
  function addToCart(product, size = null) {
    const itemSize = size || product.sizes[0];
    const cartItemId = `${product.id}-${itemSize}`;
    const existingIndex = cart.findIndex(item => item.id === cartItemId);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: cartItemId,
        product: product,
        size: itemSize,
        quantity: 1
      });
    }

    renderCart();
    cartDrawer.classList.add('open');
    showToast(`Added ${product.title} (${itemSize}) to your bag.`);
  }

  function toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    if (wishlist.has(productId)) {
      wishlist.delete(productId);
      showToast(`Removed from your wishlist.`);
    } else {
      wishlist.add(productId);
      showToast(`Saved ${product.title} to your private wishlist.`, 'heart');
    }

    renderProducts();
    renderWishlist();
  }

  // ==========================================
  // 6. EVENT LISTENERS
  // ==========================================

  // Sticky Header Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Filter Categories
  filterTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.getAttribute('data-category');
      renderProducts();
    }
  });

  // Currency Switcher
  currencySelect.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    renderProducts();
    renderCart();
    renderWishlist();
    showToast(`Currency updated to ${currentCurrency}`);
  });

  // Product Grid Delegated Events
  productsGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('.product-fav-btn');
    if (favBtn) {
      const prodId = favBtn.getAttribute('data-fav-id');
      toggleWishlist(prodId);
      return;
    }

    const qvBtn = e.target.closest('.quick-view-btn');
    if (qvBtn) {
      const prodId = qvBtn.getAttribute('data-quickview-id');
      openQuickView(prodId);
      return;
    }

    const addBtn = e.target.closest('.direct-add-btn');
    if (addBtn) {
      const prodId = addBtn.getAttribute('data-add-id');
      const prod = PRODUCTS.find(p => p.id === prodId);
      if (prod) addToCart(prod);
      return;
    }
  });

  // Cart Drawer Events
  cartToggleBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
  closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));
  cartDrawerOverlay.addEventListener('click', () => cartDrawer.classList.remove('open'));
  continueShoppingBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));

  cartItemsContainer.addEventListener('click', (e) => {
    const incBtn = e.target.closest('.inc-qty');
    const decBtn = e.target.closest('.dec-qty');
    const removeBtn = e.target.closest('.remove-item-btn');

    if (incBtn) {
      const cartId = incBtn.getAttribute('data-cart-id');
      const item = cart.find(i => i.id === cartId);
      if (item) {
        item.quantity += 1;
        renderCart();
      }
    } else if (decBtn) {
      const cartId = decBtn.getAttribute('data-cart-id');
      const item = cart.find(i => i.id === cartId);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          cart = cart.filter(i => i.id !== cartId);
        }
        renderCart();
      }
    } else if (removeBtn) {
      const cartId = removeBtn.getAttribute('data-remove-id');
      cart = cart.filter(i => i.id !== cartId);
      renderCart();
      showToast('Item removed from shopping bag.');
    }
  });

  // Wishlist Modal Events
  wishlistToggleBtn.addEventListener('click', () => {
    renderWishlist();
    wishlistModal.classList.add('active');
  });
  closeWishlistBtn.addEventListener('click', () => wishlistModal.classList.remove('active'));
  wishlistOverlay.addEventListener('click', () => wishlistModal.classList.remove('active'));

  wishlistItemsGrid.addEventListener('click', (e) => {
    const moveBtn = e.target.closest('.wishlist-to-bag-btn');
    if (moveBtn) {
      const prodId = moveBtn.getAttribute('data-product-id');
      const prod = PRODUCTS.find(p => p.id === prodId);
      if (prod) {
        addToCart(prod);
        wishlist.delete(prodId);
        renderWishlist();
        renderProducts();
        wishlistModal.classList.remove('active');
      }
    }
  });

  // Quick View Modal Close
  closeQuickViewBtn.addEventListener('click', () => quickViewModal.classList.remove('active'));
  quickViewOverlay.addEventListener('click', () => quickViewModal.classList.remove('active'));

  // Runway Gallery Modal Events
  openLookbookModalBtn.addEventListener('click', () => {
    renderRunwayGallery();
    runwayGalleryModal.classList.add('active');
  });
  closeRunwayBtn.addEventListener('click', () => runwayGalleryModal.classList.remove('active'));
  runwayOverlay.addEventListener('click', () => runwayGalleryModal.classList.remove('active'));

  // Search Overlay
  searchToggleBtn.addEventListener('click', () => {
    searchOverlayBar.classList.toggle('active');
    if (searchOverlayBar.classList.contains('active')) {
      searchInput.focus();
    }
  });
  searchCloseBtn.addEventListener('click', () => {
    searchOverlayBar.classList.remove('active');
    searchInput.value = '';
    searchQuery = '';
    renderProducts();
  });
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderProducts();
  });

  // Mobile Menu
  mobileMenuOpen.addEventListener('click', () => {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('active');
  });
  mobileMenuClose.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
  });
  drawerBackdrop.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      drawerBackdrop.classList.remove('active');
    });
  });

  // Appointment Form Submission
  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const salon = document.getElementById('salonLocation').value;
    const date = document.getElementById('preferredDate').value;
    const service = document.getElementById('serviceType').value;

    showToast(`VIP Consultation reserved for ${name} at ${salon} on ${date}.`, 'award');
    appointmentForm.reset();
  });

  // Newsletter Submission
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`Access granted. Private invitation dispatched to ${email}.`, 'sparkles');
    newsletterForm.reset();
  });

  // ==========================================
  // 6. BESPOKE ORDER & CHECKOUT ENGINE
  // ==========================================

  // Mandatory Login Gatekeeper for Ordering
  proceedCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your shopping bag is currently empty.', 'shopping-bag');
      return;
    }

    const user = MaisonAuth.getCurrentUser();
    if (!user) {
      // Gatekeeper: User is not authenticated -> prompt login/signup while keeping bag items intact
      pendingCheckout = true;
      cartDrawer.classList.remove('open');
      if (authGateBanner) authGateBanner.style.display = 'flex';
      modalSwitchToSignIn();
      accountModal.classList.add('active');
      showToast('Maison Privilège Required: Please sign in to commission your bag.', 'crown');
      return;
    }

    // User is authenticated -> proceed directly to bespoke checkout dialog
    openCheckoutModal();
  });

  // Open Checkout Modal & Populate Details
  function openCheckoutModal() {
    const user = MaisonAuth.getCurrentUser();
    if (!user) return;

    if (cart.length === 0) {
      showToast('Your shopping bag is empty.', 'shopping-bag');
      return;
    }

    // Pre-populate connoisseur details
    if (checkoutAvatar) checkoutAvatar.textContent = user.initials || 'BK';
    if (checkoutName) checkoutName.textContent = `${user.salutation || ''} ${user.fullName}`;
    if (checkoutTier) checkoutTier.textContent = `${user.tier || 'Haute Connoisseur'} • Dossier Verified`;
    if (checkoutEmail) checkoutEmail.textContent = user.email;

    // Render items in commission summary
    const subtotalUSD = cart.reduce((sum, item) => sum + (item.product.priceUSD * item.quantity), 0);
    if (checkoutSubtotal) checkoutSubtotal.textContent = formatPrice(subtotalUSD);
    if (checkoutTotal) checkoutTotal.textContent = formatPrice(subtotalUSD);

    if (checkoutItemsList) {
      checkoutItemsList.innerHTML = cart.map(item => `
        <div class="checkout-item-mini">
          <img src="${item.product.image}" alt="${item.product.title}">
          <div class="checkout-item-details">
            <h6>${item.product.title}</h6>
            <p>Size: ${item.size} • Qty: ${item.quantity}</p>
          </div>
          <div class="checkout-item-price">${formatPrice(item.product.priceUSD * item.quantity)}</div>
        </div>
      `).join('');
    }

    // Reset views
    if (checkoutFormView) checkoutFormView.style.display = 'block';
    if (checkoutReceiptView) checkoutReceiptView.style.display = 'none';

    // Close cart drawer & open checkout modal
    cartDrawer.classList.remove('open');
    accountModal.classList.remove('active');
    checkoutModal.classList.add('active');
    lucide.createIcons();
  }

  // Check if an authentication flow was triggered by a pending checkout
  function checkPendingCheckoutTransition() {
    if (pendingCheckout) {
      pendingCheckout = false;
      if (authGateBanner) authGateBanner.style.display = 'none';
      accountModal.classList.remove('active');
      setTimeout(() => {
        openCheckoutModal();
        showToast('Privilège verified. Proceeding with your bespoke commission.', 'check-circle');
      }, 350);
      return true;
    }
    return false;
  }

  // Handle Bespoke Order Submission
  if (bespokeOrderForm) {
    bespokeOrderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const user = MaisonAuth.getCurrentUser();
      if (!user) {
        showToast('Please sign in or create an account to place an order.', 'shield-alert');
        return;
      }
      if (cart.length === 0) {
        showToast('Your shopping bag is empty.', 'shopping-bag');
        return;
      }

      const addressVal = shippingAddress ? shippingAddress.value.trim() : '';
      const cityVal = shippingCity ? shippingCity.value.trim() : '';
      const countryVal = shippingCountry ? shippingCountry.value.trim() : '';
      const phoneVal = shippingPhone ? shippingPhone.value.trim() : '';
      const notesVal = shippingNotes ? shippingNotes.value.trim() : '';
      const giftBoxVal = checkoutGiftBox ? checkoutGiftBox.checked : true;
      const giftMsgVal = checkoutGiftMessage ? checkoutGiftMessage.value.trim() : '';

      const selectedPaymentRadio = document.querySelector('input[name="paymentOption"]:checked');
      const paymentVal = selectedPaymentRadio ? selectedPaymentRadio.value : 'Centurion / Black Card';

      if (!addressVal || !cityVal || !countryVal || !phoneVal) {
        showToast('Please complete all required shipping destination fields.', 'shield-alert');
        return;
      }

      const subtotalUSD = cart.reduce((sum, item) => sum + (item.product.priceUSD * item.quantity), 0);
      const orderItems = cart.map(i => ({
        id: i.product.id,
        title: i.product.title,
        size: i.size,
        quantity: i.quantity,
        priceUSD: i.product.priceUSD,
        image: i.product.image
      }));

      const submitBtn = document.getElementById('authorizeOrderBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>TRANSMITTING BESPOKE COMMISSION...</span>`;
      }

      try {
        const orderPayload = {
          items: orderItems,
          subtotalUSD: subtotalUSD,
          currency: currentCurrency,
          shippingAddress: addressVal,
          shippingCity: cityVal,
          shippingCountry: countryVal,
          shippingPhone: phoneVal,
          deliveryNotes: notesVal,
          packagingGift: giftBoxVal,
          giftMessage: giftMsgVal,
          paymentMethod: paymentVal
        };

        const result = await MaisonAuth.createOrder(orderPayload);
        const orderNum = result.orderNumber || (result.order && result.order.orderNumber) || `#MB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

        // Update receipt details
        if (orderNumberCode) orderNumberCode.textContent = orderNum;
        if (receiptClientName) receiptClientName.textContent = `${user.salutation || ''} ${user.fullName}`;
        if (receiptDestination) receiptDestination.textContent = `${addressVal}, ${cityVal}, ${countryVal}`;
        if (receiptPaymentMethod) receiptPaymentMethod.textContent = paymentVal;
        if (receiptTotal) receiptTotal.textContent = formatPrice(subtotalUSD);

        // Switch to receipt view
        if (checkoutFormView) checkoutFormView.style.display = 'none';
        if (checkoutReceiptView) checkoutReceiptView.style.display = 'block';

        // Clear cart
        cart = [];
        renderCart();

        // Refresh orders in client salon
        renderOrdersList();

        showToast(`Bespoke Commission ${orderNum} confirmed. Concierge dispatched.`, 'award');
      } catch (err) {
        showToast(err.message || 'Order authorization error.', 'shield-alert');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<i data-lucide="crown"></i> AUTHORIZE BESPOKE COMMISSION`;
          lucide.createIcons();
        }
      }
    });
  }

  // Checkout Modal Close & Receipt Navigation
  closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('active'));
  checkoutOverlay.addEventListener('click', () => checkoutModal.classList.remove('active'));
  if (finishCheckoutBtn) {
    finishCheckoutBtn.addEventListener('click', () => checkoutModal.classList.remove('active'));
  }
  if (viewOrdersInSalonBtn) {
    viewOrdersInSalonBtn.addEventListener('click', () => {
      checkoutModal.classList.remove('active');
      updateAccountState();
      accountModal.classList.add('active');
    });
  }

  // Client Salon Orders Renderer
  async function renderOrdersList() {
    const user = MaisonAuth.getCurrentUser();
    if (!user) return;

    try {
      const orders = await MaisonAuth.getOrders();
      if (modalOrdersCountLabel) {
        modalOrdersCountLabel.textContent = `${orders.length} Commission${orders.length === 1 ? '' : 's'}`;
      }
      const modalDashOrdersEl = document.getElementById('modalDashOrders');
      if (modalDashOrdersEl) {
        modalDashOrdersEl.textContent = orders.length;
      }

      if (modalOrdersList) {
        if (orders.length === 0) {
          modalOrdersList.innerHTML = `
            <div style="text-align: center; padding: 1.5rem; color: var(--color-text-dim); font-size: 0.8rem;">
              No archival commissions recorded yet.
            </div>
          `;
        } else {
          modalOrdersList.innerHTML = orders.map(ord => {
            const itemCount = (ord.items || []).reduce((sum, item) => sum + (item.quantity || 1), 0);
            const firstItemTitle = (ord.items && ord.items[0]) ? ord.items[0].title : 'Bespoke Garment';
            const extraCount = itemCount > 1 ? ` + ${itemCount - 1} other piece${itemCount > 2 ? 's' : ''}` : '';
            const totalFormatted = formatPrice(ord.subtotalUSD || 0);

            return `
              <div class="order-history-card">
                <div class="order-history-top">
                  <span class="order-history-num">${ord.orderNumber || '#MB-COMMISSION'}</span>
                  <span class="order-status-tag">${ord.status || 'In Atelier Hand-Pressing'}</span>
                </div>
                <div class="order-history-items-row">
                  <span>${firstItemTitle}${extraCount}</span>
                  <strong style="color: var(--color-gold-bright);">${totalFormatted}</strong>
                </div>
                <div style="font-size: 0.68rem; color: var(--color-text-dim); margin-top: 0.35rem; display: flex; justify-content: space-between;">
                  <span>${ord.createdAt || 'Recent'}</span>
                  <span>${ord.paymentMethod || 'Centurion'}</span>
                </div>
              </div>
            `;
          }).join('');
        }
      }
      lucide.createIcons();
    } catch (e) {
      console.error('Error fetching orders:', e);
    }
  }

  // ==========================================
  // 7. PRIVATE CLIENT SALON & AUTHENTICATION
  // ==========================================
  function updateAccountState() {
    if (typeof MaisonAuth === 'undefined') return;
    const user = MaisonAuth.getCurrentUser();

    if (user) {
      // Logged in: show initials avatar & VIP badge
      accountIconWrapper.innerHTML = `<span class="account-avatar-badge">${user.initials || 'BK'}</span>`;
      accountVipDot.style.display = 'block';

      // Update Modal to Dashboard
      modalGuestAuth.style.display = 'none';
      modalClientDashboard.classList.add('active');

      document.getElementById('modalDashAvatar').textContent = user.initials || 'BK';
      document.getElementById('modalDashTier').textContent = user.tier || 'Haute Connoisseur';
      document.getElementById('modalDashGreeting').textContent = `${user.salutation || ''} ${user.fullName}`;
      document.getElementById('modalDashId').textContent = `Dossier: ${user.id} • Member since ${user.memberSince || '2026'}`;
      document.getElementById('modalDashOrders').textContent = user.ordersCount !== undefined ? user.ordersCount : 1;
      document.getElementById('modalDashConcierge').textContent = user.concierge || 'Mme. Geneviève Laurent';

      // Render Gender & Bio
      const modalDashGenderEl = document.getElementById('modalDashGender');
      if (modalDashGenderEl) {
        modalDashGenderEl.innerHTML = `<i data-lucide="user"></i> ${user.gender || 'Prefer not to say'}`;
      }
      const modalDashBioEl = document.getElementById('modalDashBio');
      if (modalDashBioEl) {
        modalDashBioEl.textContent = user.bio ? `"${user.bio}"` : '"Maison BAKRI Connoisseur dedicated to quiet luxury."';
      }

      // Render Orders
      renderOrdersList();
    } else {
      // Guest: show user icon
      accountIconWrapper.innerHTML = `<i data-lucide="user"></i>`;
      accountVipDot.style.display = 'none';

      // Update Modal to Guest
      modalClientDashboard.classList.remove('active');
      modalGuestAuth.style.display = 'block';
      modalSwitchToSignIn();
    }
    lucide.createIcons();
  }

  // Modal navigation / tab helpers
  function modalSwitchToSignIn() {
    modalTabSignInBtn.classList.add('active');
    modalTabSignUpBtn.classList.remove('active');
    modalSignInPanel.classList.add('active');
    modalSignUpPanel.classList.remove('active');
    modalForgotPanel.classList.remove('active');
    modalAuthTitle.textContent = 'Enter the Maison';
    modalAuthSubtitle.textContent = 'Access your private salon, custom measurements, and bespoke allocations.';
    modalDemoBanner.style.display = 'flex';
  }

  function modalSwitchToSignUp() {
    modalTabSignUpBtn.classList.add('active');
    modalTabSignInBtn.classList.remove('active');
    modalSignUpPanel.classList.add('active');
    modalSignInPanel.classList.remove('active');
    modalForgotPanel.classList.remove('active');
    modalAuthTitle.textContent = 'Request Membership';
    modalAuthSubtitle.textContent = 'Join an elite circle of haute couture patrons with bespoke atelier privileges.';
    modalDemoBanner.style.display = 'none';
  }

  function modalSwitchToForgot() {
    modalTabSignInBtn.classList.remove('active');
    modalTabSignUpBtn.classList.remove('active');
    modalSignInPanel.classList.remove('active');
    modalSignUpPanel.classList.remove('active');
    modalForgotPanel.classList.add('active');
    modalAuthTitle.textContent = 'Client Key Recovery';
    modalAuthSubtitle.textContent = 'Secure dispatch of encrypted salon restoration instructions.';
    modalDemoBanner.style.display = 'none';
  }

  // Modal Open / Close
  accountToggleBtn.addEventListener('click', () => {
    if (!pendingCheckout && authGateBanner) {
      authGateBanner.style.display = 'none';
    }
    updateAccountState();
    accountModal.classList.add('active');
  });
  closeAccountBtn.addEventListener('click', () => {
    pendingCheckout = false;
    if (authGateBanner) authGateBanner.style.display = 'none';
    accountModal.classList.remove('active');
  });
  accountOverlay.addEventListener('click', () => {
    pendingCheckout = false;
    if (authGateBanner) authGateBanner.style.display = 'none';
    accountModal.classList.remove('active');
  });

  // Tab switcher events
  modalTabSignInBtn.addEventListener('click', modalSwitchToSignIn);
  modalTabSignUpBtn.addEventListener('click', modalSwitchToSignUp);
  document.getElementById('modalShowForgotBtn').addEventListener('click', (e) => { e.preventDefault(); modalSwitchToForgot(); });
  document.getElementById('modalBackToSignInFromForgot').addEventListener('click', (e) => { e.preventDefault(); modalSwitchToSignIn(); });
  document.getElementById('modalLinkToSignUp').addEventListener('click', (e) => { e.preventDefault(); modalSwitchToSignUp(); });
  document.getElementById('modalLinkToSignIn').addEventListener('click', (e) => { e.preventDefault(); modalSwitchToSignIn(); });

  // Password Visibility Toggles
  function setupPassToggle(input, btn) {
    btn.addEventListener('click', () => {
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i data-lucide="eye-off"></i>';
      } else {
        input.type = 'password';
        btn.innerHTML = '<i data-lucide="eye"></i>';
      }
      lucide.createIcons();
    });
  }
  setupPassToggle(modalLoginPassword, modalLoginPasswordToggle);
  setupPassToggle(modalRegPassword, modalRegPasswordToggle);

  // Live Password Strength Meter in Modal
  modalRegPassword.addEventListener('input', (e) => {
    const strength = MaisonAuth.getPasswordStrength(e.target.value);
    modalPwdMeterFill.className = 'password-meter-fill';
    if (strength.level === 'weak') {
      modalPwdMeterFill.classList.add('weak');
      modalPwdMeterLabel.innerHTML = `Security: <span class="weak-text">${strength.label}</span>`;
    } else if (strength.level === 'medium') {
      modalPwdMeterFill.classList.add('medium');
      modalPwdMeterLabel.innerHTML = `Security: <span class="medium-text">${strength.label}</span>`;
    } else if (strength.level === 'strong') {
      modalPwdMeterFill.classList.add('strong');
      modalPwdMeterLabel.innerHTML = `Security: <span class="strong-text">${strength.label}</span>`;
    } else {
      modalPwdMeterLabel.innerHTML = `Security: <span class="weak-text">Required</span>`;
    }
  });

  // Demo Connoisseur 1-Click Sign In
  modalQuickDemoBtn.addEventListener('click', async () => {
    modalLoginEmail.value = MaisonAuth.DEMO_CLIENT.email;
    modalLoginPassword.value = MaisonAuth.DEMO_CLIENT.password;
    showToast('Authenticating VIP Dossier for Lord Alistair...', 'sparkles');
    try {
      const user = await MaisonAuth.login(modalLoginEmail.value, modalLoginPassword.value);
      showToast(`Bienvenue, ${user.salutation} ${user.fullName}.`, 'award');
      updateAccountState();
      checkPendingCheckoutTransition();
    } catch (err) {
      showToast(err.message, 'shield-alert');
    }
  });

  // Modal Sign In Form Submit
  modalSignInForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = modalLoginEmail.value.trim();
    const pass = modalLoginPassword.value.trim();
    if (!email || !pass) {
      showToast('Please enter both your email address and password.', 'shield-alert');
      return;
    }
    const submitBtn = document.getElementById('modalSignInSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>VERIFYING CREDENTIALS...</span>`;
    try {
      const user = await MaisonAuth.login(email, pass);
      showToast(`Bienvenue, ${user.salutation} ${user.fullName}.`, 'award');
      updateAccountState();
      checkPendingCheckoutTransition();
    } catch (err) {
      showToast(err.message, 'shield-alert');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>ENTER THE MAISON</span><i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>`;
      lucide.createIcons();
    }
  });

  // Modal Sign Up Form Submit
  modalSignUpForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const salutation = document.getElementById('modalRegSalutation').value;
    const fullName = document.getElementById('modalRegFullName').value.trim();
    const gender = document.getElementById('modalRegGender').value;
    const bio = document.getElementById('modalRegBio').value.trim();
    const email = document.getElementById('modalRegEmail').value.trim();
    const password = modalRegPassword.value.trim();
    const termsAgreed = document.getElementById('modalRegTerms').checked;

    if (!termsAgreed) {
      showToast('Please accept the Maison BAKRI Connoisseur Charter to continue.', 'shield-alert');
      return;
    }

    const interests = [];
    if (document.getElementById('modalPrefCouture').checked) interests.push('Haute Couture');
    if (document.getElementById('modalPrefMenswear').checked) interests.push('Tailored Menswear');
    if (document.getElementById('modalPrefSilk').checked) interests.push('Silk & Cashmere');
    if (document.getElementById('modalPrefLeather').checked) interests.push('Artisanal Leather');

    const submitBtn = document.getElementById('modalSignUpSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>CREATING DOSSIER...</span>`;
    try {
      const newUser = await MaisonAuth.register({
        salutation,
        fullName,
        email,
        password,
        gender,
        bio,
        interests
      });
      showToast(`Private Dossier granted. Welcome, ${newUser.salutation} ${newUser.fullName}.`, 'award');
      updateAccountState();
      checkPendingCheckoutTransition();
    } catch (err) {
      showToast(err.message, 'shield-alert');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>REQUEST MAISON ACCESS</span><i data-lucide="crown" style="width: 16px; height: 16px;"></i>`;
      lucide.createIcons();
    }
  });

  // Modal Profile Editing Logic
  const modalOpenEditProfileBtn = document.getElementById('modalOpenEditProfileBtn');
  const modalCancelEditProfileBtn = document.getElementById('modalCancelEditProfileBtn');
  const modalProfileEditPanel = document.getElementById('modalProfileEditPanel');
  const modalProfileEditForm = document.getElementById('modalProfileEditForm');
  const modalEditFullName = document.getElementById('modalEditFullName');
  const modalEditSalutation = document.getElementById('modalEditSalutation');
  const modalEditGender = document.getElementById('modalEditGender');
  const modalEditBio = document.getElementById('modalEditBio');

  if (modalOpenEditProfileBtn) {
    modalOpenEditProfileBtn.addEventListener('click', () => {
      const user = MaisonAuth.getCurrentUser();
      if (user) {
        modalEditFullName.value = user.fullName || '';
        modalEditSalutation.value = user.salutation || 'Monsieur';
        modalEditGender.value = user.gender || 'Male';
        modalEditBio.value = user.bio || '';
      }
      modalProfileEditPanel.classList.add('active');
      lucide.createIcons();
    });
  }

  if (modalCancelEditProfileBtn) {
    modalCancelEditProfileBtn.addEventListener('click', () => {
      modalProfileEditPanel.classList.remove('active');
    });
  }

  if (modalProfileEditForm) {
    modalProfileEditForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = modalEditFullName.value.trim();
      const salutation = modalEditSalutation.value;
      const gender = modalEditGender.value;
      const bio = modalEditBio.value.trim();

      if (!fullName) {
        showToast('Please enter your legal name / username.', 'shield-alert');
        return;
      }

      const saveBtn = document.getElementById('modalSaveProfileBtn');
      saveBtn.disabled = true;
      saveBtn.innerHTML = `<span>SAVING DOSSIER...</span>`;

      try {
        const updated = await MaisonAuth.updateProfile({
          fullName,
          salutation,
          gender,
          bio
        });
        showToast('Bespoke dossier updated successfully.', 'check-circle');
        modalProfileEditPanel.classList.remove('active');
        updateAccountState();
      } catch (err) {
        showToast(err.message, 'shield-alert');
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = `<i data-lucide="check" style="width: 15px; height: 15px;"></i><span>Save Bespoke Dossier</span>`;
        lucide.createIcons();
      }
    });
  }

  // Modal Forgot Form Submit
  modalForgotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('modalForgotEmail').value.trim();
    if (!email) {
      showToast('Please specify your registered email.', 'shield-alert');
      return;
    }
    showToast(`Restoration dispatch initiated. Verification link sent to ${email}.`, 'sparkles');
    modalForgotForm.reset();
    setTimeout(() => modalSwitchToSignIn(), 2000);
  });

  // Modal Social & Biometric Placeholders
  document.getElementById('modalAppleAuthBtn').addEventListener('click', () => {
    showToast('Redirecting to Apple Private Relay Connoisseur Service...', 'apple');
  });
  document.getElementById('modalPasskeyAuthBtn').addEventListener('click', () => {
    showToast('Initiating Biometric Touch / Face ID salon scan...', 'key');
    setTimeout(() => {
      modalLoginEmail.value = MaisonAuth.DEMO_CLIENT.email;
      modalLoginPassword.value = MaisonAuth.DEMO_CLIENT.password;
      modalQuickDemoBtn.click();
    }, 1000);
  });

  // Concierge Inquiry Button
  document.getElementById('modalConciergeContactBtn').addEventListener('click', () => {
    showToast('Direct dispatch to Mme. Laurent opened. Expect response in 15 mins.', 'award');
  });

  // Modal Quick Nav links
  document.getElementById('modalGoCollectionsBtn').addEventListener('click', () => {
    accountModal.classList.remove('active');
  });
  document.getElementById('modalGoAtelierBtn').addEventListener('click', () => {
    accountModal.classList.remove('active');
  });

  // Modal Sign Out
  modalLogoutBtn.addEventListener('click', async () => {
    await MaisonAuth.logout();
    showToast('You have safely exited the Private Client Salon.', 'log-out');
    updateAccountState();
  });

  // Listen for global auth state change (e.g. from login.html or other tab)
  window.addEventListener('bakri-auth-changed', updateAccountState);

  // Close Modals on ESC Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      quickViewModal.classList.remove('active');
      wishlistModal.classList.remove('active');
      runwayGalleryModal.classList.remove('active');
      checkoutModal.classList.remove('active');
      accountModal.classList.remove('active');
      cartDrawer.classList.remove('open');
      mobileDrawer.classList.remove('open');
      drawerBackdrop.classList.remove('active');
      searchOverlayBar.classList.remove('active');
    }
  });

  // Initial Render
  renderProducts();
  renderCart();
  updateAccountState();
  lucide.createIcons();
});

