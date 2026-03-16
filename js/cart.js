
const Cart = (() => {
  let items = JSON.parse(localStorage.getItem('volt_cart') || '[]');

  function save() {
    localStorage.setItem('volt_cart', JSON.stringify(items));
    render();
    updateBadge();
  }

  function add(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = items.find(i => i.id === productId);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ id: productId, qty: 1 });
    }
    save();
    showToast(`✓ ${product.name} added to cart`);
    openCart();
  }

  function remove(productId) {
    items = items.filter(i => i.id !== productId);
    save();
  }

  function updateQty(productId, delta) {
    const item = items.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) remove(productId);
    else save();
  }

  function total() {
    return items.reduce((sum, item) => {
      const p = PRODUCTS.find(p => p.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }

  function count() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  function render() {
    const el = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');
    const countEl = document.getElementById('cartCount');
    if (!el) return;

    if (countEl) countEl.textContent = count();

    if (items.length === 0) {
      el.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p>Your cart is empty</p>
          <a href="${isSubPage() ? '../' : ''}pages/shop.html" class="btn-primary" onclick="closeCart()">Start Shopping →</a>
        </div>`;
      if (footer) footer.style.display = 'none';
      return;
    }

    el.innerHTML = items.map(item => {
      const p = PRODUCTS.find(p => p.id === item.id);
      if (!p) return '';
      return `
        <div class="cart-item">
          <div class="cart-item-emoji">${p.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">$${(p.price * item.qty).toLocaleString()}</div>
            <div class="cart-item-controls">
              <button class="qty-btn" onclick="Cart.updateQty(${p.id}, -1)">−</button>
              <span class="qty-display">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty(${p.id}, 1)">+</button>
            </div>
          </div>
          <button class="cart-item-remove" onclick="Cart.remove(${p.id})" title="Remove">✕</button>
        </div>`;
    }).join('');

    if (footer) footer.style.display = 'flex';
    if (totalEl) totalEl.textContent = '$' + total().toLocaleString();
  }

  function updateBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      badge.textContent = count();
      badge.style.display = count() > 0 ? 'flex' : 'none';
    }
  }

  function init() {
    render();
    updateBadge();
  }

  return { add, remove, updateQty, total, count, render, init };
})();

function isSubPage() {
  return window.location.pathname.includes('/pages/');
}

// ─── CART DRAWER ─────────────────────────────────────────────────────────────
function openCart() {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── CHECKOUT ────────────────────────────────────────────────────────────────
function checkout() {
  if (Cart.count() === 0) return;
  showToast('🎉 Order placed! Thank you for shopping at VOLT.', 'success');
  localStorage.removeItem('volt_cart');
  location.reload();
}
