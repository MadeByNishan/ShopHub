/* =============================================
   ShopHub — Landing Page Script
   ============================================= */

// ───── DATA ─────
const shops = [
  {
    name: 'Fresh Mart',
    distance: '0.5 km',
    category: 'Groceries',
    rating: '4.8',
    image: 'https://picsum.photos/seed/freshmart/500/300',
    emoji: '🥦'
  },
  {
    name: 'Daily Needs',
    distance: '1.2 km',
    category: 'General Store',
    rating: '4.5',
    image: 'https://picsum.photos/seed/dailyneeds/500/300',
    emoji: '🏪'
  },
  {
    name: 'Quick Buy',
    distance: '2.0 km',
    category: 'Mixed',
    rating: '4.3',
    image: 'https://picsum.photos/seed/quickbuy/500/300',
    emoji: '🛍'
  },
  {
    name: 'TechZone',
    distance: '3.1 km',
    category: 'Electronics',
    rating: '4.7',
    image: 'https://picsum.photos/seed/techzone/500/300',
    emoji: '💻'
  },
  {
    name: 'The Bread Box',
    distance: '0.8 km',
    category: 'Bakery',
    rating: '4.9',
    image: 'https://picsum.photos/seed/breadbox/500/300',
    emoji: '🥐'
  },
  {
    name: 'Green Basket',
    distance: '1.6 km',
    category: 'Groceries',
    rating: '4.6',
    image: 'https://picsum.photos/seed/greenbasket/500/300',
    emoji: '🥦'
  }
];

// ───── STATE ─────
let currentFilter = 'all';
let currentSearch = '';
let currentSort   = 'default';
const liked = new Set();
let activeShop = null;
let currentProductSearch = '';

// ───── MOCK PRODUCTS DATA ─────
const productsData = {
  'Groceries': [
    { name: 'Fresh Gala Apples', price: 'Rs. 180 / kg', image: 'https://picsum.photos/seed/apples/300/200', emoji: '🍎' },
    { name: 'Organic Whole Milk', price: 'Rs. 100 / L', image: 'https://picsum.photos/seed/milk/300/200', emoji: '🥛' },
    { name: 'Fresh Organic Spinach', price: 'Rs. 50 / bunch', image: 'https://picsum.photos/seed/spinach/300/200', emoji: '🥬' },
    { name: 'Brown Grade-A Eggs', price: 'Rs. 150 / dozen', image: 'https://picsum.photos/seed/eggs/300/200', emoji: '🥚' }
  ],
  'General Store': [
    { name: 'Premium Toilet Paper', price: 'Rs. 80', image: 'https://picsum.photos/seed/tp/300/200', emoji: '🧻' },
    { name: 'Herbal Toothpaste 150g', price: 'Rs. 120', image: 'https://picsum.photos/seed/toothpaste/300/200', emoji: '🪥' },
    { name: 'Eco Dish Washing Soap', price: 'Rs. 90', image: 'https://picsum.photos/seed/dishsoap/300/200', emoji: '🧼' },
    { name: 'Crispy Potato Chips', price: 'Rs. 50', image: 'https://picsum.photos/seed/chips/300/200', emoji: '🥔' }
  ],
  'Mixed': [
    { name: 'A5 Spiral Notebook', price: 'Rs. 60', image: 'https://picsum.photos/seed/notebook/300/200', emoji: '📓' },
    { name: 'Ceramic Coffee Mug', price: 'Rs. 150', image: 'https://picsum.photos/seed/mug/300/200', emoji: '☕' },
    { name: 'Stainless Steel Flask', price: 'Rs. 250', image: 'https://picsum.photos/seed/flask/300/200', emoji: '🍶' },
    { name: 'Compact Rain Umbrella', price: 'Rs. 450', image: 'https://picsum.photos/seed/umbrella/300/200', emoji: '🌂' }
  ],
  'Electronics': [
    { name: 'Wireless Ergonomic Mouse', price: 'Rs. 850', image: 'https://picsum.photos/seed/mouse/300/200', emoji: '🖱️' },
    { name: '64GB USB 3.0 Flash Drive', price: 'Rs. 600', image: 'https://picsum.photos/seed/usb/300/200', emoji: '💾' },
    { name: 'Fast Charging USB-C Cable', price: 'Rs. 300', image: 'https://picsum.photos/seed/cable/300/200', emoji: '🔌' },
    { name: 'Stereo Wired Earphones', price: 'Rs. 450', image: 'https://picsum.photos/seed/earphones/300/200', emoji: '🎧' }
  ],
  'Bakery': [
    { name: 'Rich Chocolate Fudge Cake', price: 'Rs. 650', image: 'https://picsum.photos/seed/cake/300/200', emoji: '🎂' },
    { name: 'Butter Croissant (2 Pack)', price: 'Rs. 120', image: 'https://picsum.photos/seed/croissant/300/200', emoji: '🥐' },
    { name: 'Cheesy Garlic Bread', price: 'Rs. 150', image: 'https://picsum.photos/seed/garlicbread/300/200', emoji: '🍞' },
    { name: 'Choco Chip Cookies (Box)', price: 'Rs. 200', image: 'https://picsum.photos/seed/cookies/300/200', emoji: '🍪' }
  ]
};

// ───── ELEMENTS ─────
const grid        = document.getElementById('shopGrid');
const searchInput = document.getElementById('search');
const emptyState  = document.getElementById('emptyState');
const resultCount = document.getElementById('resultCount');
const sortSelect  = document.getElementById('sortSelect');
const resetBtn    = document.getElementById('resetBtn');
const menuToggle  = document.getElementById('menuToggle');
const mobileNav   = document.getElementById('mobileNav');
const toast       = document.getElementById('toast');
const header      = document.getElementById('mainHeader');

// Shop Detail View Elements
const shopViewSection    = document.getElementById('shopViewSection');
const shopViewName       = document.getElementById('shopViewName');
const shopViewEmoji      = document.getElementById('shopViewEmoji');
const shopViewCategory   = document.getElementById('shopViewCategory');
const productGrid        = document.getElementById('productGrid');
const productSearch      = document.getElementById('productSearch');
const productEmptyState  = document.getElementById('productEmptyState');
const backToShopsBtn     = document.getElementById('backToShopsBtn');

// Page Sections to Toggle
const heroSection = document.querySelector('.hero');
const categoriesSection = document.querySelector('.categories');
const shopsSection = document.querySelector('.shops');

// ───── RENDER SHOPS ─────
function getFiltered() {
  let data = shops.filter(s => {
    const matchFilter = currentFilter === 'all' || s.category === currentFilter;
    const matchSearch = s.name.toLowerCase().includes(currentSearch) ||
                        s.category.toLowerCase().includes(currentSearch);
    return matchFilter && matchSearch;
  });

  if (currentSort === 'name') {
    data = [...data].sort((a, b) => a.name.localeCompare(b.name));
  }

  return data;
}

function render() {
  const data = getFiltered();

  // Update count label
  resultCount.textContent = data.length === 0
    ? 'No shops found'
    : `Showing ${data.length} shop${data.length !== 1 ? 's' : ''}`;

  // Empty state
  emptyState.hidden = data.length > 0;
  grid.innerHTML = '';

  data.forEach((shop, i) => {
    const isLiked = liked.has(shop.name);

    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${i * 60}ms`;
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', `${shop.name} — ${shop.category}`);

    card.innerHTML = `
      <div class="card-img-wrap">
        <img
          src="${shop.image}"
          alt="${shop.name} storefront"
          loading="lazy"
          onerror="this.src='https://picsum.photos/seed/${encodeURIComponent(shop.name)}/500/300'"
        >
        <span class="card-badge">${shop.emoji} ${shop.category}</span>
      </div>
      <div class="card-body">
        <h3>${shop.name}</h3>
        <div class="card-actions">
          <button
            class="btn-primary"
            id="view-${shop.name.replace(/\s/g,'-')}"
            aria-label="View ${shop.name}"
          >View Shop</button>
          <button
            class="btn-ghost ${isLiked ? 'liked' : ''}"
            id="like-${shop.name.replace(/\s/g,'-')}"
            aria-label="${isLiked ? 'Unlike' : 'Like'} ${shop.name}"
            data-shop="${shop.name}"
          >${isLiked ? '❤️' : '🤍'}</button>
        </div>
      </div>
    `;

    // View button click
    const viewAction = () => showShopView(shop);
    card.querySelector('.btn-primary').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      viewAction();
    });
    
    // Card click
    card.addEventListener('click', (e) => {
      e.preventDefault();
      viewAction();
    });

    // Like button
    card.querySelector('.btn-ghost').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const btn = e.currentTarget;
      const shopName = btn.dataset.shop;
      if (liked.has(shopName)) {
        liked.delete(shopName);
        btn.textContent = '🤍';
        btn.setAttribute('aria-label', `Like ${shopName}`);
        showToast(`Removed ${shopName} from favourites`);
      } else {
        liked.add(shopName);
        btn.textContent = '❤️';
        btn.setAttribute('aria-label', `Unlike ${shopName}`);
        showToast(`Added ${shopName} to favourites ❤️`);
      }
    });

    grid.appendChild(card);
  });
}

// ───── SHOP DETAIL VIEW FUNCTIONS ─────
function showShopView(shop) {
  activeShop = shop;
  currentProductSearch = '';
  if (productSearch) productSearch.value = '';
  
  // Set shop details
  if (shopViewName) shopViewName.textContent = shop.name;
  if (shopViewEmoji) shopViewEmoji.textContent = shop.emoji;
  if (shopViewCategory) shopViewCategory.textContent = shop.category;

  // Hide landing sections
  if (heroSection) heroSection.style.display = 'none';
  if (categoriesSection) categoriesSection.style.display = 'none';
  if (shopsSection) shopsSection.style.display = 'none';
  
  // Show shop detail section
  if (shopViewSection) shopViewSection.hidden = false;
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  renderProducts();
}

function hideShopView() {
  activeShop = null;
  
  // Hide shop detail section
  if (shopViewSection) shopViewSection.hidden = true;
  
  // Show landing sections
  if (heroSection) heroSection.style.display = '';
  if (categoriesSection) categoriesSection.style.display = '';
  if (shopsSection) shopsSection.style.display = '';
  
  // Scroll to shops
  const shopsEl = document.getElementById('shops');
  if (shopsEl) shopsEl.scrollIntoView({ behavior: 'instant' });
}

function renderProducts() {
  if (!activeShop) return;
  
  const products = productsData[activeShop.category] || [];
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(currentProductSearch)
  );
  
  if (!productGrid) return;
  productGrid.innerHTML = '';
  if (productEmptyState) productEmptyState.hidden = filteredProducts.length > 0;
  
  filteredProducts.forEach((product, idx) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${idx * 50}ms`;
    card.innerHTML = `
      <div class="product-img-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://picsum.photos/seed/${encodeURIComponent(product.name)}/300/200'"
        >
        <span class="product-emoji-badge">${product.emoji}</span>
      </div>
      <div class="product-card-body">
        <h4>${product.name}</h4>
        <div class="product-price-row">
          <span class="product-price">${product.price}</span>
          <button class="btn-add-cart" aria-label="Add ${product.name} to cart">Add to Cart</button>
        </div>
      </div>
    `;
    
    card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.addToCart === 'function') {
        window.addToCart(product, activeShop ? activeShop.name : 'Unknown Shop');
      } else {
        showToast(`🛒 Added ${product.name} to cart!`);
      }
    });
    
    productGrid.appendChild(card);
  });
}

function initShopView() {
  if (backToShopsBtn) {
    backToShopsBtn.addEventListener('click', hideShopView);
  }
  if (productSearch) {
    productSearch.addEventListener('input', e => {
      currentProductSearch = e.target.value.toLowerCase().trim();
      renderProducts();
    });
  }
}

// ───── TOAST ─────
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ───── COUNTER ANIMATION ─────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
}

// ───── STICKY HEADER ─────
function initHeader() {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });
}

// ───── MOBILE MENU ─────
function initMobileMenu() {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ───── FILTERS — tags in hero ─────
function initHeroTags() {
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      currentFilter = tag.dataset.filter;
      syncCatCards();
      render();
    });
  });
}

// ───── FILTERS — category cards ─────
function initCatCards() {
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      currentFilter = card.dataset.filter;
      syncHeroTags();
      render();
      // Scroll to shops
      document.getElementById('shops').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function syncCatCards() {
  document.querySelectorAll('.cat-card').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === currentFilter);
  });
}

function syncHeroTags() {
  document.querySelectorAll('.tag').forEach(t => {
    t.classList.toggle('active', t.dataset.filter === currentFilter);
  });
}

// ───── SEARCH ─────
function initSearch() {
  searchInput.addEventListener('input', e => {
    currentSearch = e.target.value.toLowerCase().trim();
    render();
  });

  document.getElementById('searchBtn').addEventListener('click', () => {
    render();
    document.getElementById('shops').scrollIntoView({ behavior: 'smooth' });
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      render();
      document.getElementById('shops').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// ───── SORT ─────
function initSort() {
  sortSelect.addEventListener('change', e => {
    currentSort = e.target.value;
    render();
  });
}

// ───── RESET ─────
function initReset() {
  resetBtn && resetBtn.addEventListener('click', () => {
    currentSearch = '';
    currentFilter = 'all';
    currentSort   = 'default';
    searchInput.value = '';
    sortSelect.value = 'default';
    syncCatCards();
    syncHeroTags();
    render();
  });
}

// ───── INIT ─────
render();
initCounters();
initHeader();
initMobileMenu();
initHeroTags();
initCatCards();
initSearch();
initSort();
initReset();
initShopView();