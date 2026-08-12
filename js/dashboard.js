/* =============================================
   ShopHub — Vendor Dashboard JavaScript
   ============================================= */

'use strict';

// ── Helpers ──
const $ = (id) => document.getElementById(id);

/* ── Notification Popup System ── */
const NOTIF_META = {
  success: { icon: '✅', title: 'Success',     cssClass: 'notif-success' },
  warning: { icon: '⚠️', title: 'Warning',     cssClass: 'notif-warning' },
  error:   { icon: '❌', title: 'Error',       cssClass: 'notif-error'   },
  info:    { icon: 'ℹ️', title: 'Information', cssClass: 'notif-info'    },
};

function showNotif(msg, type = 'info', duration = 4000) {
  const container = $('notifContainer');
  if (!container) return;

  const meta = NOTIF_META[type] || NOTIF_META.info;

  const popup = document.createElement('div');
  popup.className = `notif-popup ${meta.cssClass}`;
  // Sync the progress bar duration with the auto-dismiss duration
  popup.style.setProperty('--notif-duration', `${duration}ms`);
  popup.style.cssText += `--notif-duration:${duration}ms;`;

  popup.innerHTML = `
    <div class="notif-icon-wrap">${meta.icon}</div>
    <div class="notif-body">
      <div class="notif-title">${meta.title}</div>
      <div class="notif-msg">${msg}</div>
    </div>
    <button class="notif-close" aria-label="Dismiss notification">&times;</button>
  `;

  // Set progress bar animation duration via inline style on ::after (use CSS var)
  popup.style.setProperty('--nd', `${duration}ms`);

  container.appendChild(popup);

  // Apply progress bar duration by adding a <style> tag dynamically scoped to this popup id
  const uid = `np-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  popup.id = uid;
  const styleTag = document.createElement('style');
  styleTag.textContent = `#${uid}::after { animation-duration: ${duration}ms; }`;
  document.head.appendChild(styleTag);

  function dismiss() {
    popup.classList.add('notif-hide');
    popup.addEventListener('animationend', () => {
      popup.remove();
      styleTag.remove();
    }, { once: true });
  }

  // Auto-dismiss
  const timer = setTimeout(dismiss, duration);

  // Manual close button
  popup.querySelector('.notif-close').addEventListener('click', () => {
    clearTimeout(timer);
    dismiss();
  });
}

// Convenience alias — auto-detect type from leading emoji
function showToast(msg, duration = 3500) {
  if (msg.startsWith('✅'))      showNotif(msg.slice(2).trim(), 'success', duration);
  else if (msg.startsWith('⚠️')) showNotif(msg.slice(2).trim(), 'warning', duration);
  else if (msg.startsWith('❌')) showNotif(msg.slice(2).trim(), 'error',   duration);
  else if (msg.startsWith('💾')) showNotif(msg.slice(2).trim(), 'success', duration);
  else if (msg.startsWith('🗑️')) showNotif(msg.slice(3).trim(), 'info',    duration);
  else if (msg.startsWith('💳')) showNotif(msg.slice(2).trim(), 'info',    duration);
  else if (msg.startsWith('💰')) showNotif(msg.slice(2).trim(), 'success', duration);
  else if (msg.startsWith('💸')) showNotif(msg.slice(2).trim(), 'info',    duration);
  else if (msg.startsWith('📦')) showNotif(msg.slice(2).trim(), 'info',    duration);
  else if (msg.startsWith('🚪')) showNotif(msg.slice(2).trim(), 'warning', duration);
  else                           showNotif(msg,                  'info',    duration);
}

/* ── Center-Screen Confirmation Dialog System ── */
/**
 * Show a center-screen confirmation dialog.
 * @param {string} overlayId   - The id of the .cdialog-overlay element
 * @param {Object} options     - { detail, onConfirm, onCancel }
 */
function showCenterDialog(overlayId, options = {}) {
  const overlay = $(overlayId);
  if (!overlay) return;

  // Set detail badge text
  if (options.detail !== undefined) {
    const detailEl = overlay.querySelector('[id$="Detail"], [id$="Name"]');
    if (detailEl) detailEl.textContent = options.detail;
  }

  // Override dynamic text fields if provided
  if (options.title) {
    const titleEl = overlay.querySelector('.cdialog-title');
    if (titleEl) titleEl.textContent = options.title;
  }
  if (options.msg) {
    const msgEl = overlay.querySelector('.cdialog-msg');
    if (msgEl) msgEl.innerHTML = options.msg;
  }
  if (options.icon) {
    const iconEl = overlay.querySelector('.cdialog-icon');
    if (iconEl) iconEl.textContent = options.icon;
  }

  // Show overlay
  overlay.classList.add('active');

  // Wire confirm button
  const confirmBtn = overlay.querySelector('.btn-cdialog-confirm');
  const cancelBtn  = overlay.querySelector('.btn-cdialog-cancel');

  function close() {
    overlay.classList.remove('active');
    if (confirmBtn) confirmBtn.replaceWith(confirmBtn.cloneNode(true));
    if (cancelBtn)  cancelBtn.replaceWith(cancelBtn.cloneNode(true));
  }

  // Re-query after clone
  const newConfirm = overlay.querySelector('.btn-cdialog-confirm');
  const newCancel  = overlay.querySelector('.btn-cdialog-cancel');

  if (newConfirm) {
    newConfirm.addEventListener('click', () => {
      close();
      if (typeof options.onConfirm === 'function') options.onConfirm();
    }, { once: true });
  }

  if (newCancel) {
    newCancel.addEventListener('click', () => {
      close();
      if (typeof options.onCancel === 'function') options.onCancel();
    }, { once: true });
  }

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      close();
      if (typeof options.onCancel === 'function') options.onCancel();
    }
  }, { once: true });
}


// ── Mock Database Initialization ──
const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Premium Basmati Rice 5kg', sku: '8901234567890', price: 450, stock: 12, category: 'Groceries', desc: 'Long grain aromatic basmati rice.', img: '' },
  { id: 2, name: 'Daily Fresh Bakery Bread 400g', sku: '9780201616224', price: 65, stock: 4, category: 'Bakery', desc: 'Freshly baked whole wheat bread.', img: '' },
  { id: 3, name: 'Coca Cola Soda Can 330ml', sku: '8902506004019', price: 80, stock: 45, category: 'Beverages', desc: 'Classic carbonated cola drink.', img: '' },
  { id: 4, name: 'Amul Salted Butter 500g', sku: '8901262010122', price: 290, stock: 0, category: 'Groceries', desc: 'Delicious cream butter.', img: '' },
  { id: 5, name: 'Wireless Bluetooth Headset', sku: '7426960199225', price: 1500, stock: 8, category: 'Electronics', desc: 'Noise cancelling overhead headphones.', img: '' }
];

const DEFAULT_ORDERS = [
  { id: 'ORD-8942', customer: 'Aayush Shrestha', date: '2026-06-24', items: [{ name: 'Premium Basmati Rice 5kg', qty: 2, price: 450 }], total: 900, status: 'pending' },
  { id: 'ORD-8941', customer: 'Sita Pyakurel', date: '2026-06-23', items: [{ name: 'Coca Cola Soda Can 330ml', qty: 6, price: 80 }, { name: 'Amul Salted Butter 500g', qty: 1, price: 290 }], total: 770, status: 'shipping' },
  { id: 'ORD-8939', customer: 'Niranjan Devkota', date: '2026-06-22', items: [{ name: 'Wireless Bluetooth Headset', qty: 1, price: 1500 }], total: 1500, status: 'completed' }
];

const DEFAULT_CREDITS = [
  { name: 'Ramesh Thapa', phone: '9841098410', amount: 1450, updated: '2026-06-24' },
  { name: 'Gita Adhikari', phone: '9803123456', amount: 890, updated: '2026-06-21' }
];

const DEFAULT_TRANSACTIONS = [
  { date: '2026-06-20', category: 'Rent Payment', type: 'expense', amount: 12000, desc: 'Shop monthly rent' },
  { date: '2026-06-22', category: 'Order ORD-8939', type: 'income', amount: 1500, desc: 'Customer payout' },
  { date: '2026-06-23', category: 'Wholesale Purchase', type: 'expense', amount: 4500, desc: 'Wholesale buying of grains' },
  { date: '2026-06-24', category: 'Credit Recovery', type: 'income', amount: 500, desc: 'Partial payment by Ramesh Thapa' }
];

const DEFAULT_CREDIT_LOGS = [
  { date: '2026-06-24', msg: 'Ramesh Thapa paid Rs. 500 cash' },
  { date: '2026-06-24', msg: 'Added Rs. 1450 credit to Ramesh Thapa' },
  { date: '2026-06-21', msg: 'Added Rs. 890 credit to Gita Adhikari' }
];

const SIMULATED_BARCODES = [
  { sku: '8901234567890', name: 'Premium Basmati Rice 5kg', price: 450, category: 'Groceries', desc: 'Simulated scan item' },
  { sku: '9780201616224', name: 'Daily Fresh Bakery Bread 400g', price: 65, category: 'Bakery', desc: 'Simulated scan item' },
  { sku: '8902506004019', name: 'Coca Cola Soda Can 330ml', price: 80, category: 'Beverages', desc: 'Simulated scan item' }
];

// Initialize Storage
let products = JSON.parse(localStorage.getItem('shProducts')) || DEFAULT_PRODUCTS;
let orders = JSON.parse(localStorage.getItem('shOrders')) || DEFAULT_ORDERS;
let credits = JSON.parse(localStorage.getItem('shCredits')) || DEFAULT_CREDITS;
let transactions = JSON.parse(localStorage.getItem('shTransactions')) || DEFAULT_TRANSACTIONS;
let creditLogs = JSON.parse(localStorage.getItem('shCreditLogs')) || DEFAULT_CREDIT_LOGS;

function saveData() {
  localStorage.setItem('shProducts', JSON.stringify(products));
  localStorage.setItem('shOrders', JSON.stringify(orders));
  localStorage.setItem('shCredits', JSON.stringify(credits));
  localStorage.setItem('shTransactions', JSON.stringify(transactions));
  localStorage.setItem('shCreditLogs', JSON.stringify(creditLogs));
}

// ── DOM Elements & Tab Switching ──
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDashboardStats();
  initAddProduct();
  initInventory();
  initOrders();
  initCreditLedger();
  initFinanceSection();
  initStoreDetails();
});

// Load user store info from auth registry or mock it
function initStoreDetails() {
  $('vendorStoreName').textContent = 'Kirana Hub';
  $('vendorOwnerName').textContent = 'Prabesh & Nishan Store';
}

function navigateToPanel(targetId) {
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
  const panels = document.querySelectorAll('.dashboard-panel');
  const pageTitle = $('pageTitle');

  const matchingNavItem = document.querySelector(`.sidebar-nav .nav-item[data-target="${targetId}"]`);
  if (!matchingNavItem) return;

  // Remove active classes
  navItems.forEach(i => i.classList.remove('active'));
  panels.forEach(p => p.classList.remove('active'));

  // Set active
  matchingNavItem.classList.add('active');
  const panel = $(targetId);
  if (panel) panel.classList.add('active');

  // Update Section Header Title
  const linkText = matchingNavItem.querySelector('a').textContent.trim().replace(/[^\w\s&]/g, '').trim();
  if (pageTitle) pageTitle.textContent = linkText;

  // Close mobile sidebar menu if open
  $('appContainer')?.classList.remove('sidebar-open');
  $('sidebar')?.classList.remove('active');

  // Toggle Back to Overview button in top navbar
  const backBtn = $('btnBackOverview');
  if (backBtn) {
    if (targetId !== 'panelOverview') {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  }

  // Re-trigger specific panel updates
  if (targetId === 'panelOverview') {
    updateDashboardKPIs();
    updateStockAlerts();
    renderFinanceSVGChart();
  } else if (targetId === 'panelInventory') {
    renderInventoryTable();
  } else if (targetId === 'panelOrders') {
    renderOrdersTable();
  } else if (targetId === 'panelCredit') {
    renderCreditLedger();
  } else if (targetId === 'panelFinance') {
    renderFinanceGrid();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initNavigation() {
  const navItems = document.querySelectorAll('.sidebar-nav .nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('data-target');
      if (targetId) navigateToPanel(targetId);
    });
  });

  // Attach click events to clickable KPI cards
  document.querySelectorAll('.kpi-card[data-target]').forEach(card => {
    card.addEventListener('click', () => {
      const targetId = card.getAttribute('data-target');
      if (targetId) navigateToPanel(targetId);
    });
  });

  // Back to Overview button click
  $('btnBackOverview')?.addEventListener('click', () => {
    navigateToPanel('panelOverview');
  });

  // Mobile Drawer Toggle
  $('menuTrigger')?.addEventListener('click', () => {
    $('appContainer').classList.toggle('sidebar-open');
    $('sidebar').classList.toggle('active');
  });

  // Handle outside click to close drawer
  document.addEventListener('click', (e) => {
    const sidebar = $('sidebar');
    const trigger = $('menuTrigger');
    if (sidebar && sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== trigger) {
      $('appContainer').classList.remove('sidebar-open');
      sidebar.classList.remove('active');
    }
  });

  // Logout Toast trigger
  $('logoutBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('🚪 Logging out from Store dashboard...');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);
  });
}

// ── Component 1: Overview and Statistics ──
function initDashboardStats() {
  updateDashboardKPIs();
  updateStockAlerts();
  renderFinanceSVGChart();
}

function updateDashboardKPIs() {
  // Today's Sales (Completed orders today)
  const todayStr = new Date().toISOString().split('T')[0];
  const todaySales = orders
    .filter(o => o.status === 'completed' && o.date === todayStr)
    .reduce((sum, o) => sum + o.total, 0);
  
  // Total completed sales historical
  const totalSalesVal = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.total, 0);

  // Active Orders (Pending or Processing)
  const activeOrdersCount = orders.filter(o => o.status === 'pending' || o.status === 'shipping').length;

  // Outstanding credit
  const totalCreditVal = credits.reduce((sum, c) => sum + c.amount, 0);

  // Stats text injection
  $('statTodaySales').textContent = `Rs. ${totalSalesVal.toLocaleString()}`; // display total active sales in card
  $('statActiveOrders').textContent = activeOrdersCount;
  $('statTotalCredit').textContent = `Rs. ${totalCreditVal.toLocaleString()}`;
  $('statTotalProducts').textContent = products.length;
}

function updateStockAlerts() {
  const stockList = $('quickStockList');
  if (!stockList) return;

  const lowStockItems = products.filter(p => p.stock <= 5);
  stockList.innerHTML = '';

  if (lowStockItems.length === 0) {
    stockList.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); padding: 40px 10px;">
        <span style="font-size: 28px;">✅</span>
        <p style="font-size: 13px; font-weight: 600; margin-top: 8px;">All stocks are fully supplied!</p>
      </div>
    `;
    return;
  }

  // Sort: lowest stock first
  lowStockItems.sort((a, b) => a.stock - b.stock);

  lowStockItems.forEach(p => {
    const item = document.createElement('div');
    const isOut = p.stock === 0;
    item.className = `quick-stock-item ${isOut ? 'danger' : 'warning'}`;
    
    item.innerHTML = `
      <span class="stock-avatar">${isOut ? '❌' : '⚠️'}</span>
      <div class="stock-details">
        <h5>${p.name}</h5>
        <p>${p.category} • SKU: ${p.sku}</p>
      </div>
      <span class="stock-qty-badge">${isOut ? 'OUT' : p.stock + ' left'}</span>
    `;
    stockList.appendChild(item);
  });
}

// Draw a premium vector dynamic SVG line chart representing cash flows
function renderFinanceSVGChart() {
  const svg = $('salesOverviewChart');
  if (!svg) return;

  // ── Build dynamic monthly data from real transactions ──
  // Collect all unique year-months from transactions, sort ascending
  const monthMap = {};
  transactions.forEach(t => {
    if (!t.date) return;
    const ym = t.date.slice(0, 7); // 'YYYY-MM'
    if (!monthMap[ym]) monthMap[ym] = { income: 0, expense: 0 };
    if (t.type === 'income')  monthMap[ym].income  += t.amount;
    if (t.type === 'expense') monthMap[ym].expense += t.amount;
  });

  // Sort months and take the last 6 (or fewer)
  const sortedMonths = Object.keys(monthMap).sort();
  const displayMonths = sortedMonths.slice(-6);

  // If no real data, show a flat placeholder so the chart isn't blank
  const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let labels, incomePoints, expensePoints;

  if (displayMonths.length === 0) {
    // Fallback to current month with zero values
    const now = new Date();
    labels = [MONTH_NAMES[now.getMonth()]];
    incomePoints = [0];
    expensePoints = [0];
  } else {
    labels = displayMonths.map(ym => {
      const [, m] = ym.split('-');
      return MONTH_NAMES[parseInt(m, 10) - 1];
    });
    incomePoints  = displayMonths.map(ym => monthMap[ym].income);
    expensePoints = displayMonths.map(ym => monthMap[ym].expense);
  }

  const width = 500;
  const height = 220;
  const padding = 30;

  // Find max value for scaling (ensure minimum scale so chart isn't flat at 0)
  const allVals = [...incomePoints, ...expensePoints];
  const maxVal = Math.max(...allVals, 1000);

  // Round maxVal up to a nice number for cleaner labels
  const niceMax = Math.ceil(maxVal / 1000) * 1000;

  // Build Grid lines
  let gridLines = '';
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const yVal = padding + ((height - 2 * padding) / gridSteps) * i;
    const gridLabel = Math.round(niceMax - (niceMax / gridSteps) * i);
    gridLines += `
      <line class="chart-grid-line" x1="${padding}" y1="${yVal}" x2="${width - padding}" y2="${yVal}" />
      <text class="chart-text" x="${padding - 5}" y="${yVal + 3}" text-anchor="end">${gridLabel >= 1000 ? (gridLabel/1000).toFixed(1)+'k' : gridLabel}</text>
    `;
  }

  // Build Month Labels
  let labelRow = '';
  const xStep = labels.length > 1 ? (width - 2 * padding) / (labels.length - 1) : 0;
  for (let i = 0; i < labels.length; i++) {
    const xVal = labels.length === 1 ? width / 2 : padding + xStep * i;
    labelRow += `
      <text class="chart-text" x="${xVal}" y="${height - 8}" text-anchor="middle">${labels[i]}</text>
    `;
  }

  // Generate x/y coordinates
  const getCoordinates = (points) => {
    return points.map((p, idx) => {
      const x = labels.length === 1 ? width / 2 : padding + xStep * idx;
      const y = height - padding - ((p / niceMax) * (height - 2 * padding));
      return { x, y, val: p };
    });
  };

  const incomeCoords  = getCoordinates(incomePoints);
  const expenseCoords = getCoordinates(expensePoints);

  // Build smooth cubic bezier path
  const buildSmoothPath = (coords) => {
    if (coords.length === 1) {
      // Single point: draw a tiny horizontal dash
      return `M ${coords[0].x - 5} ${coords[0].y} L ${coords[0].x + 5} ${coords[0].y}`;
    }
    return coords.reduce((path, p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = coords[i - 1];
      const cpx = (prev.x + p.x) / 2;
      return path + ` C ${cpx} ${prev.y}, ${cpx} ${p.y}, ${p.x} ${p.y}`;
    }, '');
  };

  // Build gradient area fill path (line path + close at bottom)
  const buildAreaPath = (coords, pathStr) => {
    if (coords.length === 0) return '';
    const firstX = coords[0].x;
    const lastX  = coords[coords.length - 1].x;
    const baseY  = height - padding;
    return `${pathStr} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const incomePathStr  = buildSmoothPath(incomeCoords);
  const expensePathStr = buildSmoothPath(expenseCoords);

  // Build interactive tooltip circles (larger transparent hit target + visible dot)
  const buildTooltipPoints = (coords, color, lineType) => {
    return coords.map((p, i) => `
      <g class="chart-point-group" style="cursor:pointer;">
        <circle cx="${p.x}" cy="${p.y}" r="10" fill="transparent" />
        <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${color}" stroke="#fff" stroke-width="2" class="chart-dot" />
        <title>${labels[i]}: Rs. ${p.val.toLocaleString()} (${lineType})</title>
      </g>
    `).join('');
  };

  svg.innerHTML = `
    <defs>
      <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--danger)" stop-opacity="0.13"/>
        <stop offset="100%" stop-color="var(--danger)" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${gridLines}
    ${labelRow}
    <!-- Area fills -->
    <path d="${buildAreaPath(incomeCoords, incomePathStr)}"  fill="url(#incGrad)" />
    <path d="${buildAreaPath(expenseCoords, expensePathStr)}" fill="url(#expGrad)" />
    <!-- Income Line -->
    <path class="chart-line" d="${incomePathStr}" />
    <!-- Expense Line -->
    <path class="chart-line-expense" d="${expensePathStr}" />
    <!-- Interactive data points -->
    ${buildTooltipPoints(incomeCoords,  'var(--primary)', 'Income')}
    ${buildTooltipPoints(expenseCoords, 'var(--danger)',  'Expense')}
  `;
}




// ── Component 2: Add Product ──
function initAddProduct() {
  // Handle Drag & Drop Preview
  const dragArea = $('imageDragArea');
  const fileInput = $('prodImageFile');
  const preview = $('imagePreview');
  const previewContainer = $('imagePreviewContainer');
  const removeBtn = $('btnRemoveImage');

  dragArea.addEventListener('click', () => fileInput.click());

  dragArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dragArea.classList.add('active');
  });

  dragArea.addEventListener('dragleave', () => {
    dragArea.classList.remove('active');
  });

  dragArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dragArea.classList.remove('active');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      fileInput.files = files;
      handleFilePreview(files[0]);
    }
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      handleFilePreview(fileInput.files[0]);
    }
  });

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.value = '';
    preview.src = '#';
    previewContainer.style.display = 'none';
    dragArea.querySelector('p').style.display = 'block';
    dragArea.querySelector('span').style.display = 'block';
  });

  function handleFilePreview(file) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.src = e.target.result;
      previewContainer.style.display = 'block';
      dragArea.querySelector('p').style.display = 'none';
      dragArea.querySelector('span').style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  // Handle Submit Catalog Form
  $('addProductForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = $('prodName').value.trim();
    const sku = $('prodSKU').value.trim();
    const cat = $('prodCategory').value;
    const price = parseFloat($('prodPrice').value);
    const stock = parseInt($('prodStock').value);
    const desc = $('prodDesc').value.trim();

    if (!name || !sku || !cat || isNaN(price) || isNaN(stock)) {
      showToast('⚠️ Please fill out all required fields.');
      return;
    }

    // Add product to database
    const newProduct = {
      id: Date.now(),
      name,
      sku,
      price,
      stock,
      category: cat,
      desc,
      img: preview.src !== '#' ? preview.src : ''
    };

    products.push(newProduct);
    saveData();

    // Reset Form
    $('addProductForm').reset();
    removeBtn.click();
    updateDashboardKPIs();
    updateStockAlerts();

    // Show center-screen success dialog
    $('dialogAddProductName').textContent = `📦 ${name}  ·  Rs. ${price.toLocaleString()}  ·  Qty: ${stock}`;
    showCenterDialog('dialogAddProduct', {
      onConfirm: () => {
        // Navigate to Inventory panel
        document.querySelector('.nav-item[data-target="panelInventory"]')?.click();
      }
    });
    showToast(`✅ Added ${name} to stock catalog successfully!`);
  });
}



// ── Component 3: Manage Products & Inventory ──
function initInventory() {
  renderInventoryTable();

  // Search filter
  $('inventorySearch').addEventListener('input', renderInventoryTable);
  // Category filter
  $('inventoryCategoryFilter').addEventListener('change', renderInventoryTable);

  // Modal Cancel hooks
  $('btnCloseEditModal').addEventListener('click', () => $('editProductModal').classList.remove('active'));
  $('btnCancelEdit').addEventListener('click', () => $('editProductModal').classList.remove('active'));

  // Save edit details
  $('editProductForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idx = parseInt($('editProdIndex').value);
    const newName = $('editProdName').value.trim();
    const newPrice = parseFloat($('editProdPrice').value);
    const newStock = parseInt($('editProdStock').value);

    if (idx >= 0 && idx < products.length) {
      products[idx].name = newName;
      products[idx].price = newPrice;
      products[idx].stock = newStock;
      
      saveData();
      $('editProductModal').classList.remove('active');
      showToast('💾 Product updated successfully!');
      renderInventoryTable();
      updateDashboardKPIs();
      updateStockAlerts();
    }
  });
}

function renderInventoryTable() {
  const body = $('productTableBody');
  if (!body) return;

  const search = $('inventorySearch').value.toLowerCase();
  const filterCat = $('inventoryCategoryFilter').value;

  body.innerHTML = '';

  let filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
    const matchesCategory = filterCat === 'all' || p.category === filterCat;
    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    body.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 40px 10px;">
          No matching products found in stock.
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach((p, displayIdx) => {
    // Find index in main global products array
    const globalIdx = products.findIndex(item => item.id === p.id);

    const tr = document.createElement('tr');

    // Status label
    let statusBadge = '<span class="badge status-in">In Stock</span>';
    if (p.stock === 0) {
      statusBadge = '<span class="badge status-out">Out of Stock</span>';
    } else if (p.stock <= 5) {
      statusBadge = '<span class="badge status-low">Low Stock</span>';
    }

    tr.innerHTML = `
      <td>
        <div class="table-product-cell">
          <div class="table-product-img">${p.img ? `<img src="${p.img}" style="width:100%; height:100%; object-fit:cover; border-radius:6px;">` : '🛍️'}</div>
          <div class="product-title-text">
            <h4>${p.name}</h4>
          </div>
        </div>
      </td>
      <td><code>${p.sku}</code></td>
      <td>${p.category}</td>
      <td>Rs. ${p.price.toLocaleString()}</td>
      <td>
        <div class="qty-editor">
          <button class="btn-qty btn-minus" data-idx="${globalIdx}">-</button>
          <span class="qty-val">${p.stock}</span>
          <button class="btn-qty btn-plus" data-idx="${globalIdx}">+</button>
        </div>
      </td>
      <td>${statusBadge}</td>
      <td>
        <div class="table-actions">
          <button class="btn-action-icon edit-btn" data-idx="${globalIdx}" title="Edit product">✏️</button>
          <button class="btn-action-icon delete delete-btn" data-idx="${globalIdx}" title="Delete catalog item">🗑️</button>
        </div>
      </td>
    `;
    body.appendChild(tr);
  });

  // Action listeners for buttons
  document.querySelectorAll('.btn-minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      if (products[idx].stock > 0) {
        products[idx].stock--;
        saveData();
        renderInventoryTable();
        updateStockAlerts();
        updateDashboardKPIs();
      } else {
        showToast('⚠️ Stock is already empty!');
      }
    });
  });

  document.querySelectorAll('.btn-plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      products[idx].stock++;
      saveData();
      renderInventoryTable();
      updateStockAlerts();
      updateDashboardKPIs();
    });
  });

  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      openEditModal(idx);
    });
  });

  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      const pName = products[idx].name;

      // Show center-screen delete confirmation dialog
      $('dialogDeleteProductName').textContent = `🛍️ ${pName}`;
      showCenterDialog('dialogDeleteProduct', {
        onConfirm: () => {
          products.splice(idx, 1);
          saveData();
          renderInventoryTable();
          updateStockAlerts();
          updateDashboardKPIs();
          showToast(`🗑️ Removed ${pName}`);
        }
      });
    });
  });
}

function openEditModal(idx) {
  const p = products[idx];
  $('editProdIndex').value = idx;
  $('editProdName').value = p.name;
  $('editProdPrice').value = p.price;
  $('editProdStock').value = p.stock;

  $('editProductModal').classList.add('active');
}


// ── Component 4: View and Manage Orders ──
function initOrders() {
  renderOrdersTable();
}

function renderOrdersTable() {
  const body = $('ordersTableBody');
  if (!body) return;

  body.innerHTML = '';

  // Update order stats header
  $('statOrdersPending').textContent = orders.filter(o => o.status === 'pending').length;
  $('statOrdersShipping').textContent = orders.filter(o => o.status === 'shipping').length;
  $('statOrdersCompleted').textContent = orders.filter(o => o.status === 'completed').length;

  if (orders.length === 0) {
    body.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 40px 10px;">
          No customer orders registered yet.
        </td>
      </tr>
    `;
    return;
  }

  orders.forEach((o, oIdx) => {
    const tr = document.createElement('tr');
    
    let badgeClass = 'order-pending';
    let label = 'Pending';
    let actionBtn = `<button class="btn-primary btn-ship-order" data-idx="${oIdx}" style="padding: 6px 12px; font-size:11px;">Ship Order</button>`;

    if (o.status === 'shipping') {
      badgeClass = 'order-shipping';
      label = 'Processing';
      actionBtn = `<button class="btn-primary btn-complete-order" data-idx="${oIdx}" style="padding: 6px 12px; font-size:11px; background:var(--success); box-shadow:none;">Deliver</button>`;
    } else if (o.status === 'completed') {
      badgeClass = 'order-completed';
      label = 'Delivered';
      actionBtn = `<span style="font-size:12px; color:var(--text-secondary); font-weight:600;">Success ✓</span>`;
    }

    // Items display string
    const itemsSummary = o.items.map(item => `${item.name} (${item.qty}x)`).join(', ');

    tr.innerHTML = `
      <td><strong>#${o.id}</strong></td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td title="${itemsSummary}" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${itemsSummary}</td>
      <td>Rs. ${o.total.toLocaleString()}</td>
      <td><span class="badge ${badgeClass}">${label}</span></td>
      <td>${actionBtn}</td>
    `;
    body.appendChild(tr);
  });

  // Action listeners
  document.querySelectorAll('.btn-ship-order').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      const order = orders[idx];

      showCenterDialog('dialogOrderAction', {
        icon: '📦',
        title: 'Ship This Order?',
        msg: `Confirm that order <strong>#${order.id}</strong> for <strong>${order.customer}</strong> is ready to be shipped and set to <em>Processing</em> status.`,
        detail: `#${order.id}  ·  ${order.customer}  ·  Rs. ${order.total.toLocaleString()}`,
        onConfirm: () => {
          orders[idx].status = 'shipping';
          saveData();
          renderOrdersTable();
          updateDashboardKPIs();
          showToast(`📦 Order #${orders[idx].id} status set to Processing (Shipping)`);
        }
      });
    });
  });

  document.querySelectorAll('.btn-complete-order').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'));
      const order = orders[idx];

      showCenterDialog('dialogOrderAction', {
        icon: '✅',
        title: 'Mark as Delivered?',
        msg: `Confirm that order <strong>#${order.id}</strong> has been successfully delivered to <strong>${order.customer}</strong>. Income of <strong>Rs. ${order.total.toLocaleString()}</strong> will be recorded.`,
        detail: `#${order.id}  ·  ${order.customer}  ·  Rs. ${order.total.toLocaleString()}`,
        onConfirm: () => {
          order.status = 'completed';

          // Log income transaction!
          const newIncome = {
            date: new Date().toISOString().split('T')[0],
            category: `Order ${order.id}`,
            type: 'income',
            amount: order.total,
            desc: `Sales checkout payout by ${order.customer}`
          };
          transactions.unshift(newIncome);

          saveData();
          renderOrdersTable();
          updateDashboardKPIs();
          showToast(`✅ Order #${order.id} delivered and income recorded!`);
        }
      });
    });
  });
}


// ── Component 5: Credit Management ──
function initCreditLedger() {
  renderCreditLedger();

  // New Credit debt trigger
  $('btnOpenNewCredit').addEventListener('click', () => $('newCreditModal').classList.add('active'));
  $('btnCloseCreditModal').addEventListener('click', () => $('newCreditModal').classList.remove('active'));
  $('btnCancelCredit').addEventListener('click', () => $('newCreditModal').classList.remove('active'));

  // Record payment triggers
  $('btnClosePayModal').addEventListener('click', () => $('recordPaymentModal').classList.remove('active'));
  $('btnCancelPay').addEventListener('click', () => $('recordPaymentModal').classList.remove('active'));

  // Credit forms submit
  $('newCreditForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('credCustomerName').value.trim();
    const phone = $('credCustomerPhone').value.trim();
    const amount = parseFloat($('credAmount').value);

    if (!name || !phone || isNaN(amount)) return;

    // Show center-screen confirmation before recording debt
    showCenterDialog('dialogCreditRecord', {
      title: 'Record Debt / Credit?',
      msg: `You are about to add a debt of <strong>Rs. ${amount.toLocaleString()}</strong> to <strong>${name}</strong>'s account. This will update the credit ledger.`,
      detail: `👤 ${name}  ·  📞 ${phone}  ·  Rs. ${amount.toLocaleString()}`,
      onConfirm: () => {
        // Check if client already exists
        const matchIdx = credits.findIndex(c => c.name.toLowerCase() === name.toLowerCase() || c.phone === phone);
        const today = new Date().toISOString().split('T')[0];

        if (matchIdx !== -1) {
          credits[matchIdx].amount += amount;
          credits[matchIdx].updated = today;
        } else {
          credits.push({ name, phone, amount, updated: today });
        }

        creditLogs.unshift({
          date: today,
          msg: `Recorded Rs. ${amount.toLocaleString()} debt for ${name}`
        });

        saveData();
        $('newCreditModal').classList.remove('active');
        $('newCreditForm').reset();
        renderCreditLedger();
        updateDashboardKPIs();
        showToast(`💳 Debt recorded for ${name}`);
      },
      onCancel: () => {
        // Keep the modal open so user can edit
      }
    });
  });


  $('recordPaymentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idx = parseInt($('payCustomerIndex').value);
    const amount = parseFloat($('payAmount').value);

    if (idx >= 0 && idx < credits.length && !isNaN(amount)) {
      const client = credits[idx];
      
      if (amount > client.amount) {
        showToast('⚠️ Payment amount exceeds customer debt!');
        return;
      }

      client.amount -= amount;
      const today = new Date().toISOString().split('T')[0];
      client.updated = today;

      // Add corresponding transaction ledger income record
      transactions.unshift({
        date: today,
        category: 'Credit Recovery',
        type: 'income',
        amount: amount,
        desc: `Debt payoff payment by ${client.name}`
      });

      // Add log
      creditLogs.unshift({
        date: today,
        msg: `${client.name} paid Rs. ${amount.toLocaleString()} cash`
      });

      // Clear entry if fully paid off
      if (client.amount === 0) {
        credits.splice(idx, 1);
      }

      saveData();
      $('recordPaymentModal').classList.remove('active');
      $('recordPaymentForm').reset();
      renderCreditLedger();
      updateDashboardKPIs();
      showToast(`✅ Recorded cash payment of Rs. ${amount.toLocaleString()}`);
    }
  });
}

function renderCreditLedger() {
  const body = $('creditTableBody');
  const logContainer = $('creditLogs');
  if (!body || !logContainer) return;

  body.innerHTML = '';
  
  // Balance header
  const totalCredit = credits.reduce((sum, c) => sum + c.amount, 0);
  $('totalOutstandingLedger').textContent = `Rs. ${totalCredit.toLocaleString()}`;

  if (credits.length === 0) {
    body.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 30px 10px;">
          Clean ledger! No customers owe store credit currently.
        </td>
      </tr>
    `;
  } else {
    credits.forEach((c, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${c.name}</strong></td>
        <td><code>${c.phone}</code></td>
        <td style="color: var(--danger); font-weight:700;">Rs. ${c.amount.toLocaleString()}</td>
        <td>${c.updated}</td>
        <td>
          <button class="btn-primary pay-debt-btn" data-idx="${idx}" style="padding: 6px 12px; font-size:11px; background:#1e293b; box-shadow:none;">Record Pay</button>
        </td>
      `;
      body.appendChild(tr);
    });

    document.querySelectorAll('.pay-debt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'));
        openPaymentModal(idx);
      });
    });
  }

  // Logs list
  logContainer.innerHTML = '';
  if (creditLogs.length === 0) {
    logContainer.innerHTML = '<p style="font-size:12px; color:var(--text-muted); text-align:center; padding: 20px 0;">No ledger activity logged.</p>';
  } else {
    creditLogs.slice(0, 10).forEach(log => {
      const item = document.createElement('div');
      item.className = 'quick-stock-item';
      item.style.borderLeftColor = 'var(--primary)';
      item.innerHTML = `
        <span style="font-size:14px;">📝</span>
        <div class="stock-details">
          <p style="font-size:12px; color: var(--text-primary); font-weight: 500;">${log.msg}</p>
          <span style="font-size:10px; color:var(--text-muted);">${log.date}</span>
        </div>
      `;
      logContainer.appendChild(item);
    });
  }
}

function openPaymentModal(idx) {
  const client = credits[idx];
  $('payCustomerIndex').value = idx;
  $('payCustomerName').value = client.name;
  $('payCurrentBalance').value = `Rs. ${client.amount.toLocaleString()}`;
  $('payAmount').max = client.amount;
  $('payAmount').value = client.amount; // default full pay

  $('recordPaymentModal').classList.add('active');
}


// ── Component 6: Income & Expenses (Finance) ──
function initFinanceSection() {
  renderFinanceGrid();

  // Income logger form
  $('recordIncomeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = $('incCategory').value.trim();
    const amount = parseFloat($('incAmount').value);
    const desc = $('incDesc').value.trim();

    if (!category || isNaN(amount)) return;

    // Show center-screen dialog confirmation
    const dialogBox = $('dialogFinanceBox');
    const dialogIcon = $('dialogFinanceIcon');
    const dialogConfirm = document.querySelector('#dialogFinanceLog .btn-cdialog-confirm');

    if (dialogBox) {
      dialogBox.className = 'cdialog-box type-success';
    }
    if (dialogIcon) {
      dialogIcon.className = 'cdialog-icon type-success';
    }
    if (dialogConfirm) {
      dialogConfirm.className = 'btn-cdialog-confirm confirm-success';
    }

    showCenterDialog('dialogFinanceLog', {
      icon: '💰',
      title: 'Log Income Entry?',
      msg: `You are about to record an income of <strong>Rs. ${amount.toLocaleString()}</strong> under reference <strong>${category}</strong> to your business ledger.`,
      detail: `💰 Income  ·  ${category}  ·  Rs. ${amount.toLocaleString()}${desc ? '  ·  ' + desc : ''}`,
      onConfirm: () => {
        const newIncome = {
          date: new Date().toISOString().split('T')[0],
          category,
          type: 'income',
          amount,
          desc: desc || 'Manual income entry'
        };

        transactions.unshift(newIncome);
        saveData();
        $('recordIncomeForm').reset();
        renderFinanceGrid();
        updateDashboardKPIs();
        renderFinanceSVGChart();
        showToast(`💰 Income of Rs. ${amount.toLocaleString()} logged.`);
      }
    });
  });

  // Expense logger form
  $('recordExpenseForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const category = $('expCategory').value.trim();
    const amount = parseFloat($('expAmount').value);
    const desc = $('expDesc').value.trim();

    if (!category || isNaN(amount)) return;

    // Show center-screen dialog confirmation (expense variant — danger color)
    const dialogBox = $('dialogFinanceBox');
    const dialogIcon = $('dialogFinanceIcon');
    const dialogConfirm = document.querySelector('#dialogFinanceLog .btn-cdialog-confirm');

    if (dialogBox) {
      dialogBox.className = 'cdialog-box type-danger';
    }
    if (dialogIcon) {
      dialogIcon.className = 'cdialog-icon type-danger';
    }
    if (dialogConfirm) {
      dialogConfirm.className = 'btn-cdialog-confirm confirm-danger';
    }

    showCenterDialog('dialogFinanceLog', {
      icon: '💸',
      title: 'Log Expense Entry?',
      msg: `You are about to record an expense of <strong>Rs. ${amount.toLocaleString()}</strong> under reference <strong>${category}</strong>. This will be deducted from your net profit.`,
      detail: `💸 Expense  ·  ${category}  ·  Rs. ${amount.toLocaleString()}${desc ? '  ·  ' + desc : ''}`,
      onConfirm: () => {
        const newExpense = {
          date: new Date().toISOString().split('T')[0],
          category,
          type: 'expense',
          amount,
          desc: desc || 'Manual business cost entry'
        };

        transactions.unshift(newExpense);
        saveData();
        $('recordExpenseForm').reset();
        renderFinanceGrid();
        updateDashboardKPIs();
        renderFinanceSVGChart();
        showToast(`💸 Expense of Rs. ${amount.toLocaleString()} logged.`);
      }
    });
  });
}


function renderFinanceGrid() {
  const body = $('transactionsTableBody');
  if (!body) return;

  body.innerHTML = '';

  // Sums calculation
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netMargin = totalIncome - totalExpense;

  $('financeTotalIncome').textContent = `Rs. ${totalIncome.toLocaleString()}`;
  $('financeTotalExpenses').textContent = `Rs. ${totalExpense.toLocaleString()}`;
  
  const profitEl = $('financeNetProfit');
  profitEl.textContent = `Rs. ${netMargin.toLocaleString()}`;
  if (netMargin < 0) {
    profitEl.className = 'analytics-value expense';
  } else {
    profitEl.className = 'analytics-value profit';
  }

  // Draw transactions rows
  if (transactions.length === 0) {
    body.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 40px 10px;">
          No transactional activities logged in bookkeeping ledger.
        </td>
      </tr>
    `;
    return;
  }

  transactions.forEach(t => {
    const tr = document.createElement('tr');
    const isInc = t.type === 'income';

    tr.innerHTML = `
      <td>${t.date}</td>
      <td><strong>${t.category}</strong></td>
      <td>
        <span class="badge" style="background: ${isInc ? 'var(--success-light)' : 'var(--danger-light)'}; color: ${isInc ? 'var(--success)' : 'var(--danger)'};">
          ${isInc ? 'Income' : 'Expense'}
        </span>
      </td>
      <td style="font-weight: 700; color: ${isInc ? 'var(--success)' : 'var(--danger)'}">
        ${isInc ? '+' : '-'} Rs. ${t.amount.toLocaleString()}
      </td>
      <td><span style="font-size:12px; color: var(--text-secondary);">${t.desc || '—'}</span></td>
    `;
    body.appendChild(tr);
  });
}
