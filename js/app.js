/* ==========================================================================
   iPrime — Lógica da Vitrine (index.html)
   ========================================================================== */

const state = {
  products: [],
  settings: null,

  // Filtros Vitrine
  category: 'Todos',
  condition: 'Todos',
  storage: 'Todos',
  sort: 'default',
  search: '',
  mobileCols: 2,
  cardColorIndex: {},

  // Modal Detalhes
  activeProduct: null,
  modalColorIdx: 0,
  modalStorageIdx: 0,
  modalPaymentId: 'pix',

  lastToastText: '',
};

// ==================== ÍCONES DE CATEGORIA ====================
function renderCategoryIcon(icon) {
  const icons = {
    all: `<svg class="icon-md" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    iphone: `<svg class="icon-md" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="10" y1="5.5" x2="14" y2="5.5" stroke-linecap="round"/><line x1="10" y1="18.5" x2="14" y2="18.5" stroke-linecap="round"/></svg>`,
    macbook: `<svg class="icon-md" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20" stroke-linecap="round"/></svg>`,
    watch: `<svg class="icon-md" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6" width="11" height="12" rx="3"/><path d="M9 6V3.5a1 1 0 011-1h4a1 1 0 011 1V6M9 18v2.5a1 1 0 001 1h4a1 1 0 001-1V18" stroke-linecap="round"/><path d="M17.5 10h1.5v3h-1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    accessories: `<svg class="icon-md" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13a8 8 0 0116 0v5a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3M4 13v5a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H4"/></svg>`,
  };
  return icons[icon] || icons.all;
}

// ==================== CARREGAMENTO ====================
function loadStoreData() {
  state.products = loadStoredProducts();
  state.settings = loadStoredSettings();
}

// ==================== RENDERIZAÇÃO DA VITRINE ====================
function applyStoreSettingsUI() {
  const name = state.settings.storeName || 'iPrime';
  const subtitle = state.settings.storeSubtitle || 'iPhone Catalog';
  document.getElementById('headerStoreName').textContent = name;
  document.getElementById('headerStoreSubtitle').textContent = subtitle;
  document.getElementById('headerLogoBadge').textContent = name.substring(0, 2).toUpperCase();
  document.getElementById('footerStoreName').textContent = `${name} — Especialistas em iPhone`;
  document.title = `${name} — Catálogo Oficial de iPhones`;
}

function renderHero() {
  const heroSec = document.getElementById('heroSection');
  if (state.products.length === 0) {
    heroSec.innerHTML = '';
    return;
  }

  const featured = state.products.find((p) => p.featured) || state.products[0];
  const minPrice = Math.min(...featured.storages.map((s) => s.price));
  const colorIdx = state.cardColorIndex[featured.id] || 0;
  const activeColor = featured.colors[colorIdx] || featured.colors[0] || { name: 'Padrão', hex: '#D4BE9F' };

  heroSec.innerHTML = `
    <div class="hero-card">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="hero-badge">
            <span class="hero-badge-dot"></span>
            Destaque • ${escapeHtml(featured.condition)} • ${escapeHtml(featured.availability)}
          </span>
          <h1 class="hero-title">${escapeHtml(featured.name)}</h1>
          <p class="hero-desc">
            ${escapeHtml(featured.description || 'Qualidade e garantia Apple com atendimento personalizado.')}
          </p>
          <div class="hero-price-row">
            <span class="hero-price-label">A partir de</span>
            <span class="hero-price-value">${formatBRL(minPrice)}</span>
            <span class="pix-pill">no PIX</span>
          </div>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary" onclick="openProductModal('${escapeHtml(featured.id)}')">
              Ver detalhes
            </button>
            <button type="button" class="btn btn-white" onclick="openTradeInModal()">
              Dar usado na troca
            </button>
          </div>
        </div>
        <div class="hero-visual-col">
          <div class="hero-visual-box" onclick="openProductModal('${escapeHtml(featured.id)}')" title="Ver detalhes do ${escapeHtml(featured.name)}">
            ${renderProductVisual(featured, activeColor.hex)}
          </div>
          ${featured.colors.length > 1 ? `
            <div class="card-swatches" aria-label="Cores do destaque">
              ${featured.colors.map((c, idx) => `
                <button
                  type="button"
                  onclick="selectCardColor('${escapeHtml(featured.id)}', ${idx})"
                  title="${escapeHtml(c.name)}"
                  aria-label="Selecionar cor ${escapeHtml(c.name)}"
                  class="swatch-dot ${idx === colorIdx ? 'active' : ''}"
                  style="background-color: ${escapeHtml(c.hex)};"
                ></button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderNavigation() {
  document.getElementById('desktopNav').innerHTML = HEADER_NAV_ITEMS.map((item) => {
    const active =
      item.id === 'iPhone'
        ? state.category === 'iPhone' || state.category.startsWith('iPhone ')
        : state.category === item.id;
    return `
      <button
        type="button"
        onclick="setHeaderCategory('${escapeHtml(item.id)}')"
        class="nav-pill ${active ? 'active' : ''}"
      >
        ${escapeHtml(item.label)}
      </button>
    `;
  }).join('');

  document.getElementById('categoryBar').innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat.id;
    return `
      <button
        type="button"
        onclick="setCategory('${escapeHtml(cat.id)}')"
        class="category-card ${active ? 'active' : ''}"
      >
        ${renderCategoryIcon(cat.icon)}
        <span class="category-card-label">${escapeHtml(cat.label)}</span>
      </button>
    `;
  }).join('');
}

function renderConditionChips() {
  const conditions = ['Todos', 'Lacrado', 'Seminovo'];
  document.getElementById('conditionChips').innerHTML = conditions.map((cond) => {
    const active = state.condition === cond;
    return `
      <button
        type="button"
        onclick="setCondition('${cond}')"
        class="chip-btn ${active ? 'active' : ''}"
      >
        ${cond}
      </button>
    `;
  }).join('');
}

function renderProductsGrid() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('resultsCount');
  const clearBtn = document.getElementById('clearFiltersBtn');

  const payment12x = getPaymentOptions(state.settings).find((o) => o.id === '12x') || { installments: 12, rate: 0.095 };

  const filtered = state.products.filter((p) => {
    if (state.category !== 'Todos') {
      const catLower = (p.category || '').toLowerCase();
      const nameLower = (p.name || '').toLowerCase();
      if (state.category === 'iPhone') {
        if (!catLower.startsWith('iphone') && !nameLower.includes('iphone')) return false;
      } else if (state.category === 'MacBook') {
        if (!catLower.includes('macbook') && !nameLower.includes('macbook')) return false;
      } else if (state.category === 'Apple Watch') {
        if (!catLower.includes('watch') && !nameLower.includes('watch')) return false;
      } else if (p.category !== state.category) {
        return false;
      }
    }
    if (state.condition !== 'Todos' && p.condition !== state.condition) return false;
    if (state.storage !== 'Todos' && !p.storages.some((s) => s.size === state.storage)) return false;
    if (state.search.trim() !== '') {
      const q = state.search.trim().toLowerCase();
      const matchName = (p.name || '').toLowerCase().includes(q);
      const matchCat = (p.category || '').toLowerCase().includes(q);
      const matchCond = (p.condition || '').toLowerCase().includes(q);
      const matchColor = (p.colors || []).some((c) => c.name.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchCond && !matchColor) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    filtered.sort((a, b) => Math.min(...a.storages.map((s) => s.price)) - Math.min(...b.storages.map((s) => s.price)));
  } else if (state.sort === 'price-desc') {
    filtered.sort((a, b) => Math.min(...b.storages.map((s) => s.price)) - Math.min(...a.storages.map((s) => s.price)));
  }

  countEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'produto' : 'produtos'}`;
  const hasFilters =
    state.category !== 'Todos' ||
    state.condition !== 'Todos' ||
    state.storage !== 'Todos' ||
    state.search.trim() !== '';
  clearBtn.classList.toggle('hidden', !hasFilters);

  grid.className = `product-grid ${state.mobileCols === 2 ? 'cols-mobile-2' : 'cols-mobile-1'}`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filtered.map((p) => {
    const colorIdx = state.cardColorIndex[p.id] || 0;
    const currentColor = p.colors[colorIdx] || p.colors[0] || { name: 'Padrão', hex: '#D4BE9F' };
    const baseStorage = p.storages[0] || { size: '-', price: 0 };
    const price12x = (baseStorage.price * (1 + payment12x.rate)) / payment12x.installments;
    const isSeminovo = p.condition === 'Seminovo';

    return `
      <article class="product-card">
        <div>
          <div class="card-badges">
            <span class="badge-condition ${isSeminovo ? 'seminovo' : ''}">
              ${isSeminovo && p.battery ? `Seminovo • ${p.battery}%` : escapeHtml(p.condition)}
            </span>
            <span class="badge-availability">
              ${escapeHtml(p.availability)}
            </span>
          </div>

          <button type="button" onclick="openProductModal('${escapeHtml(p.id)}')" class="card-visual-btn" aria-label="Ver detalhes de ${escapeHtml(p.name)}">
            <div class="card-visual-inner">
              ${renderProductVisual(p, currentColor.hex)}
            </div>
          </button>

          <div class="card-swatches">
            ${p.colors.map((c, idx) => `
              <button
                type="button"
                onclick="selectCardColor('${escapeHtml(p.id)}', ${idx})"
                title="${escapeHtml(c.name)}"
                aria-label="Cor ${escapeHtml(c.name)}"
                class="swatch-dot ${idx === colorIdx ? 'active' : ''}"
                style="background-color: ${escapeHtml(c.hex)};"
              ></button>
            `).join('')}
          </div>

          <div class="card-info">
            <h3 class="card-title">${escapeHtml(p.name)}</h3>
            <p class="card-storage-meta">
              ${escapeHtml(baseStorage.size)}${p.storages.length > 1 ? ` • +${p.storages.length - 1} opções` : ''}
            </p>
          </div>
        </div>

        <div class="card-footer">
          <div class="card-price">
            ${formatBRL(baseStorage.price)}
            <span class="card-pix-tag">PIX</span>
          </div>
          <p class="card-installments">ou 12x de ${formatBRLDecimal(price12x)}</p>
          <button type="button" onclick="openProductModal('${escapeHtml(p.id)}')" class="card-cta">
            Ver detalhes
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderStorefront() {
  applyStoreSettingsUI();
  renderHero();
  renderNavigation();
  renderConditionChips();
  renderProductsGrid();
}

// ==================== AÇÕES DA VITRINE ====================
function setCategory(cat) {
  state.category = cat;
  renderNavigation();
  renderProductsGrid();
}

function setHeaderCategory(cat) {
  state.category = state.category === cat ? 'Todos' : cat;
  renderNavigation();
  renderProductsGrid();
}

function setCondition(cond) {
  state.condition = cond;
  renderConditionChips();
  renderProductsGrid();
}

function selectCardColor(id, idx) {
  state.cardColorIndex[id] = idx;
  renderHero();
  renderProductsGrid();
}

function toggleMobileGrid() {
  state.mobileCols = state.mobileCols === 2 ? 1 : 2;
  document.getElementById('gridIcon2').classList.toggle('hidden', state.mobileCols !== 2);
  document.getElementById('gridIcon1').classList.toggle('hidden', state.mobileCols !== 1);
  document.getElementById('gridToggleLabel').textContent = state.mobileCols === 2 ? '2 col' : '1 col';
  renderProductsGrid();
}

function resetAllFilters() {
  state.category = 'Todos';
  state.condition = 'Todos';
  state.storage = 'Todos';
  state.sort = 'default';
  state.search = '';
  document.getElementById('storageFilter').value = 'Todos';
  document.getElementById('sortFilter').value = 'default';
  document.getElementById('searchInputDesktop').value = '';
  document.getElementById('searchInputMobile').value = '';
  document.getElementById('clearMobileSearch').classList.add('hidden');
  renderStorefront();
}

// ==================== MODAL DE DETALHES ====================
function openProductModal(id) {
  const p = state.products.find((item) => item.id === id);
  if (!p) return;
  state.activeProduct = p;
  state.modalColorIdx = state.cardColorIndex[p.id] || 0;
  state.modalStorageIdx = 0;
  state.modalPaymentId = 'pix';
  renderProductModalContent();
  openModal('productModal');
}

function renderProductModalContent() {
  const p = state.activeProduct;
  if (!p) return;

  const paymentOptions = getPaymentOptions(state.settings);
  const color = p.colors[state.modalColorIdx] || p.colors[0] || { name: 'Padrão', hex: '#D4BE9F' };
  const storage = p.storages[state.modalStorageIdx] || p.storages[0];
  const payment = paymentOptions.find((opt) => opt.id === state.modalPaymentId) || paymentOptions[0];

  document.getElementById('modalTopTag').textContent = `${p.condition} • ${p.availability}`;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalSubtitle').textContent = p.description || '';

  const stockEl = document.getElementById('modalStockBadge');
  stockEl.textContent = `● ${p.availability}`;
  stockEl.className = `stock-badge ${p.availability === 'Pronta entrega' ? 'in-stock' : 'on-order'}`;

  document.getElementById('modalIllustration').innerHTML = renderProductVisual(p, color.hex);
  document.getElementById('modalSelectedColorLabel').textContent = `Cor: ${color.name}`;

  const semiBlock = document.getElementById('modalSeminovoBlock');
  if (p.condition === 'Seminovo' && p.battery) {
    semiBlock.classList.remove('hidden');
    document.getElementById('modalBatteryBadge').textContent = `Bateria ${p.battery}%`;
    document.getElementById('modalBatteryBar').style.width = `${Math.min(100, Math.max(0, p.battery))}%`;
  } else {
    semiBlock.classList.add('hidden');
  }

  document.getElementById('modalColorOptions').innerHTML = p.colors.map((c, idx) => `
    <button
      type="button"
      onclick="setModalColor(${idx})"
      class="color-option-btn ${idx === state.modalColorIdx ? 'active' : ''}"
    >
      <span class="color-swatch-mini" style="background-color: ${escapeHtml(c.hex)};"></span>
      ${escapeHtml(c.name)}
    </button>
  `).join('');

  document.getElementById('modalStorageOptions').innerHTML = p.storages.map((s, idx) => `
    <button
      type="button"
      onclick="setModalStorage(${idx})"
      class="storage-option-btn ${idx === state.modalStorageIdx ? 'active' : ''}"
    >
      ${escapeHtml(s.size)}
    </button>
  `).join('');

  document.getElementById('modalPaymentTabs').innerHTML = paymentOptions.map((opt) => `
    <button
      type="button"
      onclick="setModalPayment('${opt.id}')"
      class="payment-tab ${opt.id === state.modalPaymentId ? 'active' : ''}"
    >
      ${opt.label}
    </button>
  `).join('');

  const total = storage.price * (1 + payment.rate);
  const installmentVal = total / payment.installments;

  if (payment.id === 'pix') {
    document.getElementById('modalMainPrice').textContent = `${formatBRL(storage.price)} no PIX`;
    document.getElementById('modalSubPrice').textContent = 'Valor à vista com desconto aplicado';
  } else {
    document.getElementById('modalMainPrice').textContent = `${payment.installments}x de ${formatBRLDecimal(installmentVal)}`;
    document.getElementById('modalSubPrice').textContent = `Total parcelado: ${formatBRL(Math.round(total))}`;
  }
}

function setModalColor(idx) {
  state.modalColorIdx = idx;
  if (state.activeProduct) state.cardColorIndex[state.activeProduct.id] = idx;
  renderProductModalContent();
  renderHero();
  renderProductsGrid();
}

function setModalStorage(idx) {
  state.modalStorageIdx = idx;
  renderProductModalContent();
}

function setModalPayment(id) {
  state.modalPaymentId = id;
  renderProductModalContent();
}

function handleWhatsAppProduct() {
  const p = state.activeProduct;
  if (!p) return;
  const paymentOptions = getPaymentOptions(state.settings);
  const color = p.colors[state.modalColorIdx] || p.colors[0];
  const storage = p.storages[state.modalStorageIdx] || p.storages[0];
  const payment = paymentOptions.find((opt) => opt.id === state.modalPaymentId) || paymentOptions[0];
  const total = storage.price * (1 + payment.rate);
  const payText =
    payment.id === 'pix'
      ? `${formatBRL(storage.price)} no PIX`
      : `${payment.installments}x de ${formatBRLDecimal(total / payment.installments)}`;

  const condDetail = p.condition === 'Seminovo' && p.battery ? `${p.condition} (Bateria ${p.battery}%)` : p.condition;
  const msg = `Olá, ${state.settings.storeName}! Tenho interesse no ${p.name} (${storage.size}) na cor ${color.name} — Condição: ${condDetail}. Pagamento: ${payText}. Está disponível?`;
  showWhatsAppToast(msg);
}

// ==================== TRADE-IN ====================
function openTradeInModal() {
  openModal('tradeInModal');
}

function handleTradeInSubmit(e) {
  e.preventDefault();
  const model = document.getElementById('tiModel').value.trim();
  const storage = document.getElementById('tiStorage').value;
  const battery = document.getElementById('tiBattery').value;
  const condition = document.getElementById('tiCondition').value;

  const msg = `Olá, ${state.settings.storeName}! Gostaria de avaliar meu aparelho para troca (Trade-in): ${model} de ${storage}, bateria em ${battery}%, estado: ${condition}.`;
  closeModal('tradeInModal');
  showWhatsAppToast(msg);
}

// ==================== UTILITÁRIOS DE MODAL E TOAST ====================
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.remove('modal-closed'));
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el || el.classList.contains('hidden')) return;
  el.classList.add('modal-closed');
  document.body.style.overflow = '';
  setTimeout(() => el.classList.add('hidden'), 260);
}

function showWhatsAppToast(message) {
  state.lastToastText = message;
  document.getElementById('waToastMessage').textContent = message;
  document.getElementById('waToastLink').href = `https://wa.me/${state.settings.whatsapp}?text=${encodeURIComponent(message)}`;
  document.getElementById('copyToastBtn').textContent = 'Copiar texto';
  document.getElementById('waToast').classList.remove('hidden');
}

function closeWhatsAppToast() {
  document.getElementById('waToast').classList.add('hidden');
}

function copyToastMessage() {
  const btn = document.getElementById('copyToastBtn');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(state.lastToastText)
      .then(() => {
        btn.textContent = 'Copiado!';
      })
      .catch(() => fallbackCopyText(state.lastToastText, btn));
  } else {
    fallbackCopyText(state.lastToastText, btn);
  }
}

function fallbackCopyText(text, btn) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = 'Copiado!';
  } catch (e) {}
}

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', () => {
  loadStoreData();
  renderStorefront();

  // Sincronização em tempo real caso o Admin esteja aberto em outra aba
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY_PRODUCTS || e.key === STORAGE_KEY_SETTINGS) {
      loadStoreData();
      renderStorefront();
    }
  });

  // Logo limpa filtros e volta ao topo
  document.getElementById('logoLink').addEventListener('click', (e) => {
    e.preventDefault();
    resetAllFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Filtros Vitrine
  document.getElementById('storageFilter').addEventListener('change', (e) => {
    state.storage = e.target.value;
    renderProductsGrid();
  });

  document.getElementById('sortFilter').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProductsGrid();
  });

  const handleSearch = (val) => {
    state.search = val;
    document.getElementById('searchInputDesktop').value = val;
    document.getElementById('searchInputMobile').value = val;
    document.getElementById('clearMobileSearch').classList.toggle('hidden', val.length === 0);
    renderProductsGrid();
  };

  document.getElementById('searchInputDesktop').addEventListener('input', (e) => handleSearch(e.target.value));
  document.getElementById('searchInputMobile').addEventListener('input', (e) => handleSearch(e.target.value));

  document.getElementById('mobileSearchToggle').addEventListener('click', () => {
    const bar = document.getElementById('mobileSearchBar');
    bar.classList.toggle('hidden');
    if (!bar.classList.contains('hidden')) {
      document.getElementById('searchInputMobile').focus();
    }
  });

  document.getElementById('clearMobileSearch').addEventListener('click', () => {
    handleSearch('');
    document.getElementById('searchInputMobile').focus();
  });

  // Fechar modais com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['productModal', 'tradeInModal'].forEach(closeModal);
    }
  });
});
