// ─── HOMEPAGE INIT ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
  setupNav();
  setupSearch();
  renderFeatured();
  renderBestsellers();
  setupScrollReveal();
  setupCounters();
  setupNewsletter();
});

function setupNav() {
  document.querySelectorAll('.cart-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const drawer = document.getElementById('cartDrawer');
      drawer?.classList.contains('open') ? closeCart() : openCart();
    });
  });
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
  const ham = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  ham?.addEventListener('click', () => { ham.classList.toggle('open'); mobileMenu?.classList.toggle('open'); });
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function setupSearch() {
  const searchBar = document.getElementById('searchBar');
  const input     = document.getElementById('searchInput');
  const results   = document.getElementById('searchResults');
  document.querySelectorAll('.search-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      searchBar?.classList.toggle('open');
      if (searchBar?.classList.contains('open')) input?.focus();
      else if (results) results.style.display = 'none';
    });
  });
  input?.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.style.display = 'none'; return; }
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!matches.length) { results.style.display = 'none'; return; }
    results.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="Cart.add(${p.id})">
        <div class="search-result-img">${p.emoji}</div>
        <div class="search-result-info">
          <div class="search-result-name">${p.name}</div>
          <div class="search-result-price">$${p.price.toLocaleString()}</div>
        </div>
        <button class="add-to-cart-sm">+ Add</button>
      </div>`).join('');
    results.style.display = 'block';
  });
  document.addEventListener('click', e => {
    if (!searchBar?.contains(e.target) && !e.target.closest('.search-toggle'))
      if (results) results.style.display = 'none';
  });
}

function productCardHTML(p) {
  const badge    = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : '';
  const oldPrice = p.oldPrice ? `<span class="old-price">$${p.oldPrice.toLocaleString()}</span>` : '';
  const stars    = '★'.repeat(Math.floor(p.rating));
  return `
    <div class="product-card reveal">
      ${badge}
      <div class="product-img"><span>${p.emoji}</span></div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating"><span class="stars">${stars}</span><span>${p.rating} (${p.reviews.toLocaleString()})</span></div>
        <div class="product-footer">
          <div class="product-price">${oldPrice}$${p.price.toLocaleString()}</div>
          <button class="add-to-cart" onclick="Cart.add(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.filter(p => p.badge === 'new' || p.badge === 'hot').slice(0, 4).map(productCardHTML).join('');
  setupScrollReveal();
}

function renderBestsellers() {
  const grid = document.getElementById('bestsellerGrid');
  if (!grid) return;
  grid.innerHTML = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 4).map(productCardHTML).join('');
  setupScrollReveal();
}

function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

function setupCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = parseFloat(el.dataset.target), isD = target%1!==0;
      let cur = 0; const inc = target / (1800/16);
      const t = setInterval(() => { cur += inc; if(cur>=target){cur=target;clearInterval(t);} el.textContent=isD?cur.toFixed(1):Math.floor(cur).toLocaleString(); }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
}

function setupNewsletter() {
  document.getElementById('newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault(); showToast("🎉 You're subscribed! Welcome to VOLT."); 
    e.target.reset();
  });
}
