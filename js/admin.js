/* =============================================
   ShopHub — Super Admin JavaScript
   ============================================= */

'use strict';

const $ = (id) => document.getElementById(id);

// ── Notification Popup System ──
const NOTIF_META = {
  success: { icon: '✅', title: 'Success', cssClass: 'notif-success' },
  warning: { icon: '⚠️', title: 'Warning', cssClass: 'notif-warning' },
  error: { icon: '❌', title: 'Error', cssClass: 'notif-error' },
  info: { icon: 'ℹ️', title: 'Information', cssClass: 'notif-info' },
};

function showNotif(msg, type = 'info', duration = 4000) {
  const container = $('notifContainer');
  if (!container) return;

  const meta = NOTIF_META[type] || NOTIF_META.info;
  const popup = document.createElement('div');
  popup.className = `notif-popup ${meta.cssClass}`;

  popup.innerHTML = `
    <div class="notif-icon-wrap">${meta.icon}</div>
    <div style="flex: 1;">
      <div class="notif-title" style="font-weight: 700; font-size: 13px;">${meta.title}</div>
      <div class="notif-msg" style="font-size: 12px; margin-top: 2px;">${msg}</div>
    </div>
    <button class="notif-close" aria-label="Dismiss notification">&times;</button>
  `;

  container.appendChild(popup);

  function dismiss() {
    popup.classList.add('notif-hide');
    popup.addEventListener('animationend', () => {
      popup.remove();
    }, { once: true });
  }

  const timer = setTimeout(dismiss, duration);

  popup.querySelector('.notif-close').addEventListener('click', () => {
    clearTimeout(timer);
    dismiss();
  });
}

// ── Mock Database Initialization ──
const DEFAULT_SHOPS = [
  { id: 1, name: "Kirana Bazar", owner: "Ram Prasad", category: "Groceries", productsCount: 14, rating: 4.8, reviewsCount: 22, revenue: 142000, status: "active", email: "ram@kiranabazar.com", phone: "9851011111", joined: "2026-01-10" },
  { id: 2, name: "Fresh Bakes", owner: "Sita Kumari", category: "Bakery", productsCount: 8, rating: 4.5, reviewsCount: 15, revenue: 89000, status: "active", email: "sita@freshbakes.com", phone: "9841022222", joined: "2026-02-15" },
  { id: 3, name: "ElectroWorld", owner: "Sandeep Kc", category: "Electronics", productsCount: 42, rating: 3.2, reviewsCount: 38, revenue: 450000, status: "active", email: "sandeep@electroworld.com", phone: "9803033333", joined: "2026-03-01" },
  { id: 4, name: "Organic Greens Store", owner: "Niraj Thapa", category: "Groceries", productsCount: 19, rating: 4.9, reviewsCount: 9, revenue: 45000, status: "pending", email: "niraj@organicgreens.com", phone: "9861044444", joined: "2026-06-25" },
  { id: 5, name: "Fashion Lounge", owner: "Pooja Shrestha", category: "Other", productsCount: 0, rating: 0.0, reviewsCount: 0, revenue: 0, status: "suspended", email: "pooja@fashionlounge.com", phone: "9812055555", joined: "2026-05-12" }
];

const DEFAULT_PRODUCTS = [
  { id: 101, name: "Premium Basmati Rice 5kg", sku: "8901234567890", category: "Groceries", price: 450, stock: 12, status: "approved", seller: "Kirana Bazar", img: "" },
  { id: 102, name: "Daily Fresh Bakery Bread 400g", sku: "9780201616224", category: "Bakery", price: 65, stock: 4, status: "approved", seller: "Fresh Bakes", img: "" },
  { id: 103, name: "Coca Cola Soda Can 330ml", sku: "8902506004019", category: "Beverages", price: 80, stock: 45, status: "approved", seller: "Kirana Bazar", img: "" },
  { id: 104, name: "Wireless Bluetooth Headset", sku: "7426960199225", category: "Electronics", price: 1500, stock: 8, status: "flagged", seller: "ElectroWorld", img: "" },
  { id: 105, name: "Generic Copycat Headset Pro", sku: "7426960199299", category: "Electronics", price: 950, stock: 150, status: "pending", seller: "ElectroWorld", img: "" }
];

const DEFAULT_REVIEWS = [
  { id: 1, author: "Aayush Shrestha", shop: "Kirana Bazar", rating: 5, text: "Excellent basmati rice, fast packaging and delivery by the vendor shop!", date: "2026-06-24", flag: "good" },
  { id: 2, author: "Sita Pyakurel", shop: "Fresh Bakes", rating: 4, text: "The whole wheat bread was extremely fresh, though delivery was slightly late.", date: "2026-06-23", flag: "good" },
  { id: 3, author: "Niranjan Devkota", shop: "ElectroWorld", rating: 2, text: "The bluetooth headset stopped working after 3 days. Seller refusing return policy.", date: "2026-06-22", flag: "warn" }
];

const DEFAULT_CUSTOMERS = [
  { name: "Aayush Shrestha", email: "aayush@gmail.com", phone: "9841000000", role: "Customer", joined: "2026-01-15", status: "active" },
  { name: "Sita Pyakurel", email: "sita.p@gmail.com", phone: "9803000001", role: "Customer", joined: "2026-02-20", status: "active" },
  { name: "Niranjan Devkota", email: "niranjan@gmail.com", phone: "9861000002", role: "Customer", joined: "2026-03-05", status: "active" }
];

// Initialize LocalStorage Database if empty
let shops = JSON.parse(localStorage.getItem('adminShops')) || DEFAULT_SHOPS;
let products = JSON.parse(localStorage.getItem('adminProducts')) || DEFAULT_PRODUCTS;
let reviews = JSON.parse(localStorage.getItem('adminReviews')) || DEFAULT_REVIEWS;
let customers = JSON.parse(localStorage.getItem('adminCustomers')) || DEFAULT_CUSTOMERS;

function saveDB() {
  localStorage.setItem('adminShops', JSON.stringify(shops));
  localStorage.setItem('adminProducts', JSON.stringify(products));
  localStorage.setItem('adminReviews', JSON.stringify(reviews));
  localStorage.setItem('adminCustomers', JSON.stringify(customers));
}

// ── Tab Management / Panel Switching ──
function navigateToPanel(targetId) {
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  const panels = document.querySelectorAll('.dashboard-panel');
  const matchingNavItem = document.querySelector(`.sidebar-nav .nav-item[data-target="${targetId}"]`);
  if (!matchingNavItem) return;

  navItems.forEach(n => n.classList.remove('active'));
  panels.forEach(panel => panel.classList.remove('active'));

  matchingNavItem.classList.add('active');
  const targetEl = $(targetId);
  if (targetEl) targetEl.classList.add('active');

  const titleText = matchingNavItem.querySelector('a').textContent.trim().replace(/[^\w\s&]/g, '').trim();
  if ($('headerTitle')) $('headerTitle').textContent = titleText;
  if ($('headerBreadcrumb')) $('headerBreadcrumb').textContent = titleText;

  // Toggle Back to Overview button
  const backBtn = $('btnBackOverview');
  if (backBtn) {
    if (targetId !== 'panelOverview') {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
  item.addEventListener('click', function (e) {
    e.preventDefault();
    const targetPanel = this.getAttribute('data-target');
    if (targetPanel) navigateToPanel(targetPanel);
  });
});

document.querySelectorAll('.kpi-card[data-target]').forEach(card => {
  card.addEventListener('click', () => {
    const targetId = card.getAttribute('data-target');
    if (targetId) navigateToPanel(targetId);
  });
});

$('btnBackOverview')?.addEventListener('click', () => {
  navigateToPanel('panelOverview');
});

// ── Load Overview Panel Stats ──
function loadOverviewStats() {
  $('statTotalShops').textContent = shops.length;
  $('statTotalUsers').textContent = shops.length + customers.length;
  $('statTotalProducts').textContent = products.length;

  const avg = (shops.reduce((acc, s) => acc + s.rating, 0) / shops.filter(s => s.rating > 0).length || 0).toFixed(1);
  $('statAvgRating').textContent = avg;

  const flagged = products.filter(p => p.status === 'flagged').length;
  $('statFlagged').textContent = flagged;

  // Category breakdown calculation
  const total = products.length;
  const countCat = (cat) => products.filter(p => p.category === cat).length;

  const grocPct = total ? Math.round((countCat('Groceries') / total) * 100) : 0;
  const bakePct = total ? Math.round((countCat('Bakery') / total) * 100) : 0;
  const bevPct = total ? Math.round((countCat('Beverages') / total) * 100) : 0;
  const elecPct = total ? Math.round((countCat('Electronics') / total) * 100) : 0;
  const genPct = total ? Math.round((countCat('General Store') / total) * 100) : 0;

  $('catGrocPct').textContent = `${grocPct}%`;
  $('catGrocBar').style.width = `${grocPct}%`;

  $('catBakePct').textContent = `${bakePct}%`;
  $('catBakeBar').style.width = `${bakePct}%`;

  $('catBevPct').textContent = `${bevPct}%`;
  $('catBevBar').style.width = `${bevPct}%`;

  $('catElecPct').textContent = `${elecPct}%`;
  $('catElecBar').style.width = `${elecPct}%`;

  $('catGenPct').textContent = `${genPct}%`;
  $('catGenBar').style.width = `${genPct}%`;

  // Mini Chart Bars Generation
  const chartContainer = $('registrationChart');
  const labelContainer = $('registrationLabels');
  chartContainer.innerHTML = '';
  labelContainer.innerHTML = '';
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const values = [2, 5, 3, 8, 4, 6, 9]; // Simulated shop growth

  values.forEach((v, i) => {
    const bar = document.createElement('div');
    bar.className = 'chart-bar' + (i === values.length - 1 ? ' active' : '');
    bar.style.height = `${v * 10}%`;
    bar.setAttribute('data-val', `+${v}`);
    chartContainer.appendChild(bar);

    const lbl = document.createElement('span');
    lbl.textContent = days[i];
    labelContainer.appendChild(lbl);
  });

  // Recent Activity Feed
  const activityBody = $('activityTableBody');
  activityBody.innerHTML = `
    <tr>
      <td><strong>New Shop Registration Request</strong></td>
      <td>Organic Greens Store</td>
      <td><span class="status-badge status-pending">Pending Approval</span></td>
      <td>10 mins ago</td>
    </tr>
    <tr>
      <td><strong>Reported Product Flagged</strong></td>
      <td>ElectroWorld (Wireless Headset)</td>
      <td><span class="status-badge status-suspended">Moderation Flag</span></td>
      <td>1 hour ago</td>
    </tr>
    <tr>
      <td><strong>New Customer Review Logged</strong></td>
      <td>Kirana Bazar (Ram Prasad)</td>
      <td><span class="status-badge status-active">Activity Log</span></td>
      <td>3 hours ago</td>
    </tr>
  `;
}

// ── Monitor Shops Panel ──
function renderShops() {
  const tbody = $('shopsTableBody');
  const searchVal = $('shopSearch').value.toLowerCase();
  const filterVal = $('shopStatusFilter').value;
  tbody.innerHTML = '';

  const filteredShops = shops.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchVal) || s.owner.toLowerCase().includes(searchVal);
    const matchesStatus = filterVal === 'all' || s.status === filterVal;
    return matchesSearch && matchesStatus;
  });

  if (filteredShops.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 30px; color: var(--text-muted);">No shops match search filters.</td></tr>`;
    return;
  }

  filteredShops.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="shop-cell">
          <div class="shop-thumb">🏪</div>
          <div class="shop-cell-info">
            <span class="shop-cell-name">${s.name}</span>
            <span class="shop-cell-meta">ID: SH-00${s.id}</span>
          </div>
        </div>
      </td>
      <td><strong>${s.owner}</strong></td>
      <td>${s.category}</td>
      <td>${s.productsCount} items</td>
      <td>
        <div class="star-rating">
          <span class="star-filled">★</span>
          <span class="rating-num">${s.rating || '0.0'}</span>
        </div>
      </td>
      <td><strong>Rs. ${s.revenue.toLocaleString()}</strong></td>
      <td>
        <span class="status-badge ${s.status === 'active' ? 'status-active' : s.status === 'pending' ? 'status-pending' : 'status-suspended'}">${s.status}</span>
      </td>
      <td>
        <div class="action-btns">
          <button class="btn-icon-sm view" onclick="showShopDetail(${s.id})" title="View Details">👁️</button>
          ${s.status === 'pending' ? `<button class="btn-icon-sm ok" onclick="approveShop(${s.id})" title="Approve Shop">✅</button>` : ''}
          ${s.status === 'active' ? `<button class="btn-icon-sm warn" onclick="suspendShop(${s.id})" title="Suspend Shop">🚫</button>` : ''}
          ${s.status === 'suspended' ? `<button class="btn-icon-sm ok" onclick="activateShop(${s.id})" title="Activate Shop">✅</button>` : ''}
          <button class="btn-icon-sm del" onclick="deleteShop(${s.id})" title="Delete Shop">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Shop actions mapping
window.showShopDetail = function (id) {
  const shop = shops.find(s => s.id === id);
  if (!shop) return;

  $('shopModalTitle').textContent = shop.name;
  $('shopModalContent').innerHTML = `
    <p><strong>Owner Name:</strong> ${shop.owner}</p>
    <p><strong>Email Address:</strong> ${shop.email}</p>
    <p><strong>Phone Number:</strong> ${shop.phone}</p>
    <p><strong>Joined Date:</strong> ${shop.joined}</p>
    <p><strong>Total Listed Products:</strong> ${shop.productsCount} items</p>
    <p><strong>Total Store Revenue:</strong> Rs. ${shop.revenue.toLocaleString()}</p>
    <p><strong>Store Rating:</strong> ${shop.rating} Stars (${shop.reviewsCount} reviews)</p>
    <p><strong>Current Status:</strong> <span class="status-badge ${shop.status === 'active' ? 'status-active' : 'status-suspended'}">${shop.status}</span></p>
  `;

  const suspendBtn = $('shopModalSuspendBtn');
  if (shop.status === 'active') {
    suspendBtn.textContent = '🚫 Suspend Shop';
    suspendBtn.style.background = 'var(--danger-light)';
    suspendBtn.style.color = 'var(--danger)';
    suspendBtn.style.display = 'block';
    suspendBtn.onclick = () => { suspendShop(shop.id); toggleModal('shopModal', false); };
  } else if (shop.status === 'suspended') {
    suspendBtn.textContent = '✅ Activate Shop';
    suspendBtn.style.background = 'var(--success-light)';
    suspendBtn.style.color = 'var(--success)';
    suspendBtn.style.display = 'block';
    suspendBtn.onclick = () => { activateShop(shop.id); toggleModal('shopModal', false); };
  } else {
    suspendBtn.style.display = 'none';
  }

  toggleModal('shopModal', true);
};

window.approveShop = function (id) {
  const shop = shops.find(s => s.id === id);
  if (shop) {
    shop.status = 'active';
    saveDB();
    renderShops();
    loadOverviewStats();
    showNotif(`Shop "${shop.name}" has been approved and is now active!`, 'success');
  }
};

window.suspendShop = function (id) {
  const shop = shops.find(s => s.id === id);
  if (shop) {
    shop.status = 'suspended';
    saveDB();
    renderShops();
    loadOverviewStats();
    showNotif(`Shop "${shop.name}" has been suspended!`, 'warning');
  }
};

window.activateShop = function (id) {
  const shop = shops.find(s => s.id === id);
  if (shop) {
    shop.status = 'active';
    saveDB();
    renderShops();
    loadOverviewStats();
    showNotif(`Shop "${shop.name}" activated again!`, 'success');
  }
};

window.deleteShop = function (id) {
  if (confirm("Are you sure you want to completely delete this vendor shop from the system?")) {
    shops = shops.filter(s => s.id !== id);
    saveDB();
    renderShops();
    loadOverviewStats();
    showNotif("Shop successfully removed.", "error");
  }
};

function toggleModal(id, show) {
  const modal = $(id);
  if (modal) {
    if (show) modal.classList.add('active');
    else modal.classList.remove('active');
  }
}

// Modal event wires
$('shopModalClose').onclick = () => toggleModal('shopModal', false);
$('shopModalCloseBtn').onclick = () => toggleModal('shopModal', false);

// ── Product Monitor Panel ──
function renderProducts() {
  const grid = $('productMonitorGrid');
  const searchVal = $('productSearch').value.toLowerCase();
  const catVal = $('productCategoryFilter').value;
  const statVal = $('productStatusFilter').value;
  grid.innerHTML = '';

  const filteredProds = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchVal) || p.sku.includes(searchVal) || p.seller.toLowerCase().includes(searchVal);
    const matchesCat = catVal === 'all' || p.category === catVal;
    const matchesStat = statVal === 'all' || p.status === statVal;
    return matchesSearch && matchesCat && matchesStat;
  });

  // Load product status stats
  $('statProdApproved').textContent = products.filter(p => p.status === 'approved').length;
  $('statProdPending').textContent = products.filter(p => p.status === 'pending').length;
  $('statProdFlagged').textContent = products.filter(p => p.status === 'flagged').length;

  if (filteredProds.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;"><div class="empty-icon">📦</div><p>No products found matching filters.</p></div>`;
    return;
  }

  filteredProds.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-monitor-card';
    card.innerHTML = `
      <div class="product-thumb-wrap">
        📦
        <div class="product-status-pin">
          <span class="status-badge ${p.status === 'approved' ? 'status-active' : p.status === 'pending' ? 'status-pending' : 'status-suspended'}">${p.status}</span>
        </div>
      </div>
      <div>
        <div class="product-name">${p.name}</div>
        <div class="product-sku">SKU: ${p.sku}</div>
      </div>
      <div class="product-seller">🏪 Store: <strong>${p.seller}</strong></div>
      <div class="product-meta">
        <span class="product-price">Rs. ${p.price}</span>
        <span class="${p.stock < 10 ? 'product-stock-low' : 'product-stock-ok'}">Stock: ${p.stock}</span>
      </div>
      <div class="product-actions">
        ${p.status !== 'approved' ? `<button class="btn-sm approve" onclick="moderateProduct(${p.id}, 'approved')">Approve</button>` : ''}
        ${p.status !== 'flagged' ? `<button class="btn-sm flag" onclick="moderateProduct(${p.id}, 'flagged')">Flag</button>` : ''}
        <button class="btn-sm remove" onclick="deleteProduct(${p.id})">Delete</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

window.moderateProduct = function (id, newStatus) {
  const p = products.find(prod => prod.id === id);
  if (p) {
    p.status = newStatus;
    saveDB();
    renderProducts();
    loadOverviewStats();
    showNotif(`Product "${p.name}" marked as ${newStatus}.`, newStatus === 'approved' ? 'success' : 'warning');
  }
};

window.deleteProduct = function (id) {
  if (confirm("Remove this product listing entirely?")) {
    products = products.filter(p => p.id !== id);
    saveDB();
    renderProducts();
    loadOverviewStats();
    showNotif("Product deleted successfully.", "error");
  }
};

// ── Reviews & Feedback Panel ──
function renderReviews() {
  const container = $('reviewsList');
  const searchVal = $('reviewSearch').value.toLowerCase();
  const rateVal = $('reviewRatingFilter').value;
  container.innerHTML = '';

  const filteredReviews = reviews.filter(r => {
    const matchesSearch = r.text.toLowerCase().includes(searchVal) || r.author.toLowerCase().includes(searchVal) || r.shop.toLowerCase().includes(searchVal);
    const matchesRating = rateVal === 'all' || r.rating === parseInt(rateVal);
    return matchesSearch && matchesRating;
  });

  $('reviewCount').textContent = `${filteredReviews.length} reviews`;

  // Render rating distribution breakdown dynamically
  const distContainer = $('ratingDistribution');
  distContainer.innerHTML = '';
  for (let stars = 5; stars >= 1; stars--) {
    const totalWithStars = reviews.filter(r => r.rating === stars).length;
    const pct = reviews.length ? Math.round((totalWithStars / reviews.length) * 100) : 0;

    const row = document.createElement('div');
    row.className = 'progress-wrap';
    row.innerHTML = `
      <div class="progress-label">
        <span>⭐ ${stars} Star</span>
        <span>${totalWithStars} (${pct}%)</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill ${stars >= 4 ? 'green' : stars === 3 ? 'gold' : 'rose'}" style="width:${pct}%"></div>
      </div>
    `;
    distContainer.appendChild(row);
  }

  // Render Top Rated Shops list
  const topTable = $('topRatedTableBody');
  topTable.innerHTML = '';
  const sortedShops = [...shops].sort((a, b) => b.rating - a.rating).slice(0, 3);
  sortedShops.forEach((s, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>#${idx + 1}</strong></td>
      <td><strong>${s.name}</strong></td>
      <td>
        <span class="star-rating">
          <span class="star-filled">★</span> ${s.rating}
        </span>
      </td>
      <td>${s.reviewsCount} reviews</td>
    `;
    topTable.appendChild(tr);
  });

  if (filteredReviews.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">💬</div><p>No reviews match search filters.</p></div>`;
    return;
  }

  filteredReviews.forEach(r => {
    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-avatar" style="background: ${r.rating >= 4 ? 'var(--success)' : 'var(--danger)'}">
        ${r.author.charAt(0)}
      </div>
      <div class="review-body">
        <div class="review-top">
          <div>
            <span class="review-author">${r.author}</span>
            <div class="review-shop">🏪 Shop: <strong>${r.shop}</strong></div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="star-rating">
              ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
            </div>
            <span class="review-flag ${r.flag === 'good' ? 'flag-good' : 'flag-warn'}">${r.flag}</span>
          </div>
        </div>
        <p class="review-text">${r.text}</p>
        <div class="review-date">Date: ${r.date}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

// ── Users & Shops Panel (List Section) ──
let currentUserTab = 'customers';
function renderUsers() {
  const tbody = $('usersTableBody');
  tbody.innerHTML = '';

  if (currentUserTab === 'customers') {
    // Render Customer List
    $('statUsersTotal').textContent = customers.length;
    $('statShopsActive').textContent = shops.filter(s => s.status === 'active').length;
    $('statShopsPending').textContent = shops.filter(s => s.status === 'pending').length;
    $('statShopsSuspended').textContent = shops.filter(s => s.status === 'suspended').length;

    customers.forEach((c, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="shop-cell">
            <div class="shop-thumb" style="border-radius: 50%; background: var(--accent-light); color: var(--accent);">👤</div>
            <div class="shop-cell-info">
              <span class="shop-cell-name">${c.name}</span>
              <span class="shop-cell-meta">Joined</span>
            </div>
          </div>
        </td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td><strong style="color:var(--accent); font-size:12px;">Customer</strong></td>
        <td>${c.joined}</td>
        <td><span class="status-badge status-active">${c.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon-sm del" onclick="deleteCustomer(${idx})" title="Delete User">🗑️</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } else {
    // Render Vendors (based on Shop list owners)
    shops.forEach((s) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="shop-cell">
            <div class="shop-thumb" style="border-radius: 50%; background: var(--primary-xlight); color: var(--primary)">👤</div>
            <div class="shop-cell-info">
              <span class="shop-cell-name">${s.owner}</span>
              <span class="shop-cell-meta">Vendor Shop: ${s.name}</span>
            </div>
          </div>
        </td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td><strong style="color:var(--primary); font-size:12px;">Vendor</strong></td>
        <td>${s.joined}</td>
        <td><span class="status-badge ${s.status === 'active' ? 'status-active' : s.status === 'suspended' ? 'status-suspended' : 'status-pending'}">${s.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon-sm view" onclick="showShopDetail(${s.id})" title="View Details">👁️</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }
}

window.deleteCustomer = function (idx) {
  if (confirm("Permanently delete this customer account?")) {
    customers.splice(idx, 1);
    saveDB();
    renderUsers();
    loadOverviewStats();
    showNotif("User account deleted successfully.", "error");
  }
};

// Tabs Event listeners for Users section
$('tabCustomers').onclick = function () {
  document.querySelectorAll('#userTabBar .tab-btn').forEach(btn => btn.classList.remove('active'));
  this.classList.add('active');
  currentUserTab = 'customers';
  renderUsers();
};
$('tabVendors').onclick = function () {
  document.querySelectorAll('#userTabBar .tab-btn').forEach(btn => btn.classList.remove('active'));
  this.classList.add('active');
  currentUserTab = 'vendors';
  renderUsers();
};

// ── Search & Filter Event Wires ──
$('shopSearch').oninput = renderShops;
$('shopStatusFilter').onchange = renderShops;

$('productSearch').oninput = renderProducts;
$('productCategoryFilter').onchange = renderProducts;
$('productStatusFilter').onchange = renderProducts;

$('reviewSearch').oninput = renderReviews;
$('reviewRatingFilter').onchange = renderReviews;

// ── Notification Bell System ──
const bellNotifications = [];
let bellOpen = false;

function buildBellNotifications() {
  bellNotifications.length = 0;

  // Pending shops need approval
  shops.filter(s => s.status === 'pending').forEach(s => {
    bellNotifications.push({
      id: `shop-pending-${s.id}`,
      icon: '🏪',
      type: 'warning',
      msg: `New shop awaiting approval`,
      sub: `"${s.name}" by ${s.owner}`,
      time: 'Just now',
      unread: true,
      action: () => activatePanelById('panelShops'),
    });
  });

  // Flagged products
  products.filter(p => p.status === 'flagged').forEach(p => {
    bellNotifications.push({
      id: `prod-flagged-${p.id}`,
      icon: '🚩',
      type: 'danger',
      msg: `Flagged product needs review`,
      sub: `"${p.name}" — ${p.seller}`,
      time: '1h ago',
      unread: true,
      action: () => activatePanelById('panelProducts'),
    });
  });

  // Pending products
  products.filter(p => p.status === 'pending').forEach(p => {
    bellNotifications.push({
      id: `prod-pending-${p.id}`,
      icon: '⏳',
      type: 'info',
      msg: `Product pending moderation`,
      sub: `"${p.name}" — ${p.seller}`,
      time: '2h ago',
      unread: true,
      action: () => activatePanelById('panelProducts'),
    });
  });

  // Low-rated or flagged reviews
  reviews.filter(r => r.rating <= 2 || r.flag === 'warn').forEach(r => {
    bellNotifications.push({
      id: `review-warn-${r.id}`,
      icon: '⚠️',
      type: 'warning',
      msg: `Low-rated review flagged`,
      sub: `${r.author} on "${r.shop}" — ${r.rating}★`,
      time: '3h ago',
      unread: false,
      action: () => activatePanelById('panelReviews'),
    });
  });

  // All-OK info if no alerts
  if (bellNotifications.length === 0) {
    bellNotifications.push({
      id: 'all-ok',
      icon: '✅',
      type: 'success',
      msg: 'Everything looks great!',
      sub: 'No pending actions on the platform.',
      time: 'Now',
      unread: false,
      action: null,
    });
  }
}

function activatePanelById(panelId) {
  document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`.sidebar-nav .nav-item[data-target="${panelId}"]`);
  if (navItem) navItem.classList.add('active');

  document.querySelectorAll('.dashboard-panel').forEach(p => p.classList.remove('active'));
  const panel = $(panelId);
  if (panel) panel.classList.add('active');

  const titleEl = navItem ? navItem.querySelector('a') : null;
  if (titleEl) {
    const titleText = titleEl.textContent.trim().replace(/[^\w\s&]/g, '').trim();
    $('headerTitle').textContent = titleText;
    $('headerBreadcrumb').textContent = titleText;
  }

  closeBellDropdown();
}

function renderBellDropdown() {
  const list = $('notifList');
  const badge = $('notifBadge');
  const label = $('notifUnreadLabel');
  if (!list) return;

  list.innerHTML = '';
  const unreadCount = bellNotifications.filter(n => n.unread).length;

  // Update badge
  if (unreadCount > 0) {
    badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
  label.textContent = unreadCount > 0 ? `· ${unreadCount} unread` : '· All caught up';

  if (bellNotifications.length === 0) {
    list.innerHTML = `
      <div class="notif-empty">
        <div class="notif-empty-icon">🔕</div>
        <p>No notifications right now</p>
      </div>
    `;
    return;
  }

  bellNotifications.forEach(n => {
    const item = document.createElement('div');
    item.className = `notif-item ${n.unread ? 'unread' : ''}`;
    item.dataset.notifId = n.id;
    item.innerHTML = `
      <div class="notif-item-icon type-${n.type}">${n.icon}</div>
      <div class="notif-item-body">
        <div class="notif-item-msg">${n.msg}</div>
        <div class="notif-item-sub">${n.sub}</div>
      </div>
      <div class="notif-item-time">${n.time}</div>
    `;
    item.addEventListener('click', () => {
      n.unread = false;
      renderBellDropdown();
      if (n.action) n.action();
    });
    list.appendChild(item);
  });
}

function openBellDropdown() {
  const dropdown = $('notifDropdown');
  const btn = $('notifBtn');
  if (!dropdown) return;
  dropdown.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  bellOpen = true;
}

function closeBellDropdown() {
  const dropdown = $('notifDropdown');
  const btn = $('notifBtn');
  if (!dropdown) return;
  dropdown.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  bellOpen = false;
}

// Wire up bell button
$('notifBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  if (bellOpen) {
    closeBellDropdown();
  } else {
    buildBellNotifications();
    renderBellDropdown();
    openBellDropdown();
  }
});

// Mark all as read
$('notifMarkAll').addEventListener('click', (e) => {
  e.stopPropagation();
  bellNotifications.forEach(n => { n.unread = false; });
  renderBellDropdown();
});

// "View all activity" → Overview panel
$('notifViewAll').addEventListener('click', (e) => {
  e.preventDefault();
  activatePanelById('panelOverview');
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (bellOpen && !$('notifBtnWrap').contains(e.target)) {
    closeBellDropdown();
  }
});

// ── Initialize Dashboard ──
document.addEventListener('DOMContentLoaded', () => {
  $('todayDate').textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  loadOverviewStats();
  renderShops();
  renderProducts();
  renderReviews();
  renderUsers();

  // Prime the badge count without opening the dropdown
  buildBellNotifications();
  renderBellDropdown();
});