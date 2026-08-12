/* =============================================
   ShopHub — Customer Dashboard & Cart JS
   ============================================= */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const CART_KEY = 'shophub_cart';
  const DELIVERY_FEE = 50;

  // ───────────────────────────────────────────
  //  PROFILE / USER DATA
  // ───────────────────────────────────────────
  const profileTrigger = document.getElementById('profileTrigger');
  const profileDropdown = document.getElementById('profileDropdown');
  const logoutBtn = document.getElementById('logoutBtn');
  const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');

  function getCurrentUser() {
    try {
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed.email) {
          return {
            name: parsed.name || parsed.email.split('@')[0],
            email: parsed.email
          };
        }
      }
    } catch (e) {
      console.error('Error reading currentUser:', e);
    }
    return null;
  }



  // Update DOM with user data
  const navUsername = document.getElementById('navUsername');
  const dropdownUsername = document.getElementById('dropdownUsername');
  const dropdownEmail = document.getElementById('dropdownEmail');
  const mobileUsername = document.getElementById('mobileUsername');
  const mobileEmail = document.getElementById('mobileEmail');

  const loggedUser = getCurrentUser();
  if (loggedUser) {
    if (navUsername) navUsername.textContent = loggedUser.name;
    if (dropdownUsername) dropdownUsername.textContent = loggedUser.name;
    if (dropdownEmail) dropdownEmail.textContent = loggedUser.email;
    if (mobileUsername) mobileUsername.textContent = loggedUser.name;
    if (mobileEmail) mobileEmail.textContent = loggedUser.email;
  }

  // Toggle dropdown
  if (profileTrigger && profileDropdown) {
    profileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = profileTrigger.getAttribute('aria-expanded') === 'true';
      profileTrigger.setAttribute('aria-expanded', !isExpanded);
      profileDropdown.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileTrigger.setAttribute('aria-expanded', 'false');
        profileDropdown.classList.remove('show');
      }
    });
  }

  // Logout handler
  function handleLogout(e) {
    if (e) e.preventDefault();
    localStorage.removeItem('currentUser');

    if (typeof showToast === 'function') {
      showToast('🔒 Logging out... See you soon!');
    }

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  }

  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);


  // ───────────────────────────────────────────
  //  CART SYSTEM
  // ───────────────────────────────────────────
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function parsePrice(priceStr) {
    if (typeof priceStr === 'number') return priceStr;
    const match = String(priceStr).match(/[\d,]+/);
    return match ? parseInt(match[0].replace(/,/g, ''), 10) : 0;
  }

  // Add item
  window.addToCart = function(product, shopName) {
    const cart = getCart();
    const existing = cart.find(item => item.name === product.name && item.shop === shopName);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        name: product.name,
        price: product.price,
        priceNum: parsePrice(product.price),
        emoji: product.emoji || '📦',
        shop: shopName || 'Local Store',
        qty: 1
      });
    }
    saveCart(cart);
    renderCartDrawer();
    updateCartBadge();

    if (typeof showToast === 'function') {
      showToast(`🛒 Added ${product.name} to cart!`);
    }
  };

  function removeFromCart(index) {
    const cart = getCart();
    const removed = cart.splice(index, 1);
    saveCart(cart);
    renderCartDrawer();
    updateCartBadge();
    if (removed.length && typeof showToast === 'function') {
      showToast(`🗑️ Removed ${removed[0].name} from cart`);
    }
  }

  function changeQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty = Math.max(1, cart[index].qty + delta);
    saveCart(cart);
    renderCartDrawer();
    updateCartBadge();
  }

  function clearCart() {
    saveCart([]);
    renderCartDrawer();
    updateCartBadge();
    if (typeof showToast === 'function') {
      showToast('🗑️ Cart cleared!');
    }
  }

  function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badges = document.querySelectorAll('#cartCountBadge');
    badges.forEach(b => {
      b.textContent = totalItems;
    });
  }

  function renderCartDrawer() {
    const body = document.getElementById('cartDrawerBody');
    const footer = document.getElementById('cartDrawerFooter');
    if (!body) return;

    const cart = getCart();

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty-state">
          <span class="empty-icon">🛒</span>
          <h4>Your cart is empty</h4>
          <p>Browse shops and add products to start shopping!</p>
        </div>
      `;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = '';

    let itemsHTML = '';
    cart.forEach((item, idx) => {
      itemsHTML += `
        <div class="cart-item-card">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <span class="cart-item-shop">from ${item.shop}</span>
            <span class="cart-item-price">${item.price}</span>
          </div>
          <div class="cart-item-actions">
            <div class="qty-controls">
              <button class="qty-btn" data-action="minus" data-idx="${idx}" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" data-action="plus" data-idx="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn-remove-item" data-idx="${idx}" aria-label="Remove ${item.name}">🗑️</button>
          </div>
        </div>
      `;
    });

    body.innerHTML = itemsHTML;

    body.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx, 10);
        const delta = btn.dataset.action === 'plus' ? 1 : -1;
        changeQty(idx, delta);
      });
    });
    body.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromCart(parseInt(btn.dataset.idx, 10));
      });
    });

    const subtotal = cart.reduce((s, item) => s + item.priceNum * item.qty, 0);
    const total = subtotal + (subtotal > 0 ? DELIVERY_FEE : 0);

    const subtotalEl = document.getElementById('cartSubtotal');
    const deliveryEl = document.getElementById('cartDeliveryFee');
    const totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = `Rs. ${subtotal.toLocaleString()}`;
    if (deliveryEl) deliveryEl.textContent = `Rs. ${DELIVERY_FEE}`;
    if (totalEl) totalEl.textContent = `Rs. ${total.toLocaleString()}`;
  }

  // Drawer Toggle
  const cartTrigger = document.getElementById('cartTrigger');
  const cartTriggerMobile = document.getElementById('cartTriggerMobile');
  const cartOverlay = document.getElementById('cartDrawerOverlay');
  const btnCloseCart = document.getElementById('btnCloseCart');
  const btnClearCart = document.getElementById('btnClearCart');

  function openCartDrawer() {
    renderCartDrawer();
    if (cartOverlay) cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    if (cartOverlay) cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (cartTrigger) {
    cartTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCartDrawer();
    });
  }
  if (cartTriggerMobile) {
    cartTriggerMobile.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCartDrawer();
    });
  }
  if (btnCloseCart) {
    btnCloseCart.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeCartDrawer();
    });
  }
  if (btnClearCart) {
    btnClearCart.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      clearCart();
    });
  }


  // Overlay Click & Escape Key
  document.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCartDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
    }
  });

  // Init
  updateCartBadge();
  renderCartDrawer();
});
