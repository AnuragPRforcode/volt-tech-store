// ─── SHOP PAGE ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
  setupShopNav();
  initShop();
  setupScrollReveal();
});

function setupShopNav() {
  document.querySelectorAll('.cart-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const drawer = document.getElementById('cartDrawer');
      drawer?.classList.contains('open') ? closeCart() : openCart();
    });
  });
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);

  const ham = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  ham?.addEventListener('click', () => {
    ham.classList.toggle('open');
    mobileMenu?.classList.toggle('open');
  });

  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

let activeFilters = { categories: [], minPrice: 0, maxPrice: 10000, rating: 0, sort: 'default' };

function initShop() {
  // Check URL param for category
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    activeFilters.categories = [cat];
    // Check the checkbox
    const cb = document.querySelector(`.cat-checkbox[value="${cat}"]`);
    if (cb) cb.checked = true;
  }

  // Category checkboxes
  document.querySelectorAll('.cat-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      activeFilters.categories = [...document.querySelectorAll('.cat-checkbox:checked')].map(c => c.value);
      renderShopGrid();
    });
  });

  // Price inputs
  document.getElementById('minPrice')?.addEventListener('input', e => {
    activeFilters.minPrice = Number(e.target.value) || 0;
    renderShopGrid();
  });
  document.getElementById('maxPrice')?.addEventListener('input', e => {
    activeFilters.maxPrice = Number(e.target.value) || 99999;
    renderShopGrid();
  });

  // Rating
  document.querySelectorAll('.rating-radio').forEach(r => {
    r.addEventListener('change', () => {
      activeFilters.rating = Number(r.value);
      renderShopGrid();
    });
  });

  // Sort
  document.getElementById('sortSelect')?.addEventListener('change', e => {
    activeFilters.sort = e.target.value;
    renderShopGrid();
  });

  // Clear filters
  document.getElementById('clearFilters')?.addEventListener('click', () => {
    activeFilters = { categories: [], minPrice: 0, maxPrice: 10000, rating: 0, sort: 'default' };
    document.querySelectorAll('.cat-checkbox').forEach(cb => cb.checked = false);
    document.querySelectorAll('.rating-radio').forEach(r => r.checked = false);
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('sortSelect').value = 'default';
    renderShopGrid();
  });

  renderShopGrid();
}

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (activeFilters.categories.length > 0) {
    list = list.filter(p => activeFilters.categories.includes(p.category));
  }
  list = list.filter(p => p.price >= activeFilters.minPrice && p.price <= activeFilters.maxPrice);
  if (activeFilters.rating > 0) {
    list = list.filter(p => p.rating >= activeFilters.rating);
  }

  switch (activeFilters.sort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
    case 'popular':    list.sort((a, b) => b.reviews - a.reviews); break;
    case 'newest':     list.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0)); break;
  }

  return list;
}

function productCardHTML(p) {
  const badge = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : '';
  const oldPrice = p.oldPrice ? `<span class="old-price">$${p.oldPrice.toLocaleString()}</span>` : '';
  const stars = '★'.repeat(Math.floor(p.rating));
  return `
    <div class="product-card reveal">
      ${badge}
      <div class="product-img"><span>${p.emoji}</span></div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span>${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">${oldPrice}$${p.price.toLocaleString()}</div>
          <button class="add-to-cart" onclick="Cart.add(${p.id})">Add</button>
        </div>
      </div>
    </div>`;
}

function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  const countEl = document.getElementById('productCount');
  const list = getFilteredProducts();

  if (countEl) countEl.textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;

  if (!list.length) {
    grid.innerHTML = `<div class="no-results"><div style="font-size:3rem;margin-bottom:1rem">🔍</div><h3>No products found</h3><p>Try adjusting your filters</p></div>`;
    return;
  }

  grid.innerHTML = list.map(productCardHTML).join('');
  setupScrollReveal();
}

function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.05 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}
