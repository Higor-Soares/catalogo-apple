/* ==========================================================================
   LZiPhones — Lógica da Vitrine Simplificada (index.html)
   ========================================================================== */

const state = {
  products: [],
  settings: null,

  // Filtros Vitrine
  line: 'Todos',
  condition: 'Todos',
  availability: 'Todos',
  sort: 'default',
  search: '',
  mobileCols: 2,
  cardColorIndex: {},
  cardImageIndex: {},

  // Modal Detalhes
  activeProduct: null,
  modalColorIdx: 0,
  modalImageIdx: 0,
  modalStorageIdx: 0,

  lastToastText: '',
};

// ==================== CARREGAMENTO ====================
function loadStoreData() {
  state.products = loadStoredProducts();
  state.settings = loadStoredSettings();
}

// ==================== IDENTIDADE VISUAL ====================
function formatBrandWordmark(name) {
  const clean = String(name || 'LZiPhones').trim();
  if (/^lz/i.test(clean)) {
    return `<span class="brand-serif">${escapeHtml(clean.slice(0, 2))}</span>${escapeHtml(clean.slice(2))}`;
  }
  return escapeHtml(clean);
}

function applyStoreSettingsUI() {
  const name = (state.settings && state.settings.storeName) || 'LZiPhones';
  const subtitle = (state.settings && state.settings.storeSubtitle) || 'Catálogo Oficial';
  const headerNameEl = document.getElementById('headerStoreName');
  const headerSubEl = document.getElementById('headerStoreSubtitle');
  const footerNameEl = document.getElementById('footerStoreName');
  if (headerNameEl) headerNameEl.innerHTML = formatBrandWordmark(name);
  if (headerSubEl) headerSubEl.textContent = subtitle;
  if (footerNameEl) footerNameEl.textContent = `${name} — Especialistas em iPhone`;
  document.title = `${name} — Catálogo Oficial de iPhones`;
}

// ==================== RENDERIZAÇÃO DA VITRINE ====================
function renderConditionChips() {
  const container = document.getElementById('conditionChips');
  if (!container) return;
  const conditions = ['Todos', 'Lacrado', 'Seminovo'];
  container.innerHTML = conditions.map((cond) => {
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

  const filtered = state.products.filter((p) => {
    if (state.line !== 'Todos' && p.category !== state.line) return false;
    if (state.condition !== 'Todos' && p.condition !== state.condition) return false;
    if (state.availability !== 'Todos') {
      const availLower = (p.availability || '').toLowerCase();
      if (state.availability === 'Pronta entrega' && !availLower.includes('pronta')) return false;
      if (state.availability === 'Por encomenda' && !availLower.includes('encomenda')) return false;
    }
    if (state.search.trim() !== '') {
      const q = state.search.trim().toLowerCase();
      const matchName = (p.name || '').toLowerCase().includes(q);
      const matchCat = (p.category || '').toLowerCase().includes(q);
      const matchCond = (p.condition || '').toLowerCase().includes(q);
      const matchColor = (p.colors || []).some((c) => c.name.toLowerCase().includes(q));
      const matchStorage = (p.storages || []).some((s) => s.size.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchCond && !matchColor && !matchStorage) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    filtered.sort((a, b) => Math.min(...a.storages.map((s) => s.price)) - Math.min(...b.storages.map((s) => s.price)));
  } else if (state.sort === 'price-desc') {
    filtered.sort((a, b) => Math.min(...b.storages.map((s) => s.price)) - Math.min(...a.storages.map((s) => s.price)));
  }

  countEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? 'aparelho' : 'aparelhos'}`;
  const hasFilters =
    state.line !== 'Todos' ||
    state.condition !== 'Todos' ||
    state.availability !== 'Todos' ||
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
    const images = getProductImages(p);
    const hasCarousel = images.length > 1;
    const imgIdx = hasCarousel ? ((state.cardImageIndex[p.id] || 0) % images.length + images.length) % images.length : 0;
    const baseStorage = p.storages[0] || { size: '-', price: 0 };
    const isSeminovo = p.condition === 'Seminovo';
    const isEncomenda = (p.availability || '').toLowerCase().includes('encomenda');
    const availLabel = isEncomenda ? 'Por encomenda' : (p.availability || 'Pronta entrega');

    return `
      <article class="product-card">
        <div>
          <div class="card-badges">
            <span class="badge-condition ${isSeminovo ? 'seminovo' : ''}">
              ${isSeminovo && p.battery ? `Seminovo • ${p.battery}%` : escapeHtml(p.condition)}
            </span>
            <span class="badge-availability ${isEncomenda ? 'on-order' : 'in-stock'}">
              ${escapeHtml(availLabel)}
            </span>
          </div>

          <div
            class="card-visual-stage ${images.length > 0 ? 'has-photo' : ''}"
            data-product-id="${escapeHtml(p.id)}"
            ontouchstart="handleCardTouchStart(event)"
            ontouchend="handleCardTouchEnd(event, '${escapeHtml(p.id)}')"
          >
            <button type="button" onclick="openProductModal('${escapeHtml(p.id)}')" class="card-visual-btn" aria-label="Ver detalhes de ${escapeHtml(p.name)}">
              <div class="card-visual-inner ${images.length > 0 ? 'is-photo' : ''}">
                ${renderProductVisual(p, currentColor.hex, imgIdx)}
              </div>
            </button>
            ${hasCarousel ? `
              <button
                type="button"
                class="carousel-nav-btn prev card-carousel-btn"
                onclick="stepCardImage(event, '${escapeHtml(p.id)}', -1)"
                aria-label="Foto anterior de ${escapeHtml(p.name)}"
              >
                <svg class="icon-sm" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                class="carousel-nav-btn next card-carousel-btn"
                onclick="stepCardImage(event, '${escapeHtml(p.id)}', 1)"
                aria-label="Próxima foto de ${escapeHtml(p.name)}"
              >
                <svg class="icon-sm" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <span class="carousel-counter card-carousel-counter">${imgIdx + 1}/${images.length}</span>
              <div class="carousel-dots" role="tablist" aria-label="Fotos de ${escapeHtml(p.name)}">
                ${images.map((_, dotIdx) => `
                  <button
                    type="button"
                    class="carousel-dot ${dotIdx === imgIdx ? 'active' : ''}"
                    onclick="setCardImage(event, '${escapeHtml(p.id)}', ${dotIdx})"
                    aria-label="Ver foto ${dotIdx + 1}"
                  ></button>
                `).join('')}
              </div>
            ` : ''}
          </div>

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
          <p class="card-installments">em até 18x com juros da maquininha</p>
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
  renderConditionChips();
  renderProductsGrid();
}

// ==================== AÇÕES DA VITRINE ====================
function setCondition(cond) {
  state.condition = cond;
  renderConditionChips();
  renderProductsGrid();
}

function selectCardColor(id, idx) {
  state.cardColorIndex[id] = idx;
  renderProductsGrid();
}

let touchStartX = 0;

function handleCardTouchStart(e) {
  if (e.touches && e.touches.length > 0) {
    touchStartX = e.touches[0].clientX;
  }
}

function handleCardTouchEnd(e, id) {
  if (!e.changedTouches || e.changedTouches.length === 0) return;
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) < 35) return;
  const p = state.products.find((item) => item.id === id);
  if (!p || getProductImages(p).length <= 1) return;
  stepCardImage(e, id, diff < 0 ? 1 : -1);
}

function stepCardImage(e, id, delta) {
  if (e) e.stopPropagation();
  const p = state.products.find((item) => item.id === id);
  if (!p) return;
  const images = getProductImages(p);
  if (images.length <= 1) return;
  const curr = state.cardImageIndex[id] || 0;
  state.cardImageIndex[id] = ((curr + delta) % images.length + images.length) % images.length;
  renderProductsGrid();
}

function setCardImage(e, id, idx) {
  if (e) e.stopPropagation();
  state.cardImageIndex[id] = idx;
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
  state.line = 'Todos';
  state.condition = 'Todos';
  state.availability = 'Todos';
  state.sort = 'default';
  state.search = '';
  const availEl = document.getElementById('availabilityFilter');
  if (availEl) availEl.value = 'Todos';
  document.getElementById('lineFilter').value = 'Todos';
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
  state.modalImageIdx = state.cardImageIndex[p.id] || 0;
  state.modalStorageIdx = 0;
  renderProductModalContent();
  openModal('productModal');
}

function stepModalImage(delta) {
  const p = state.activeProduct;
  if (!p) return;
  const images = getProductImages(p);
  if (images.length <= 1) return;
  state.modalImageIdx = ((state.modalImageIdx + delta) % images.length + images.length) % images.length;
  state.cardImageIndex[p.id] = state.modalImageIdx;
  renderProductModalContent();
  renderProductsGrid();
}

function setModalImage(idx) {
  const p = state.activeProduct;
  if (!p) return;
  state.modalImageIdx = idx;
  state.cardImageIndex[p.id] = idx;
  renderProductModalContent();
  renderProductsGrid();
}

function renderProductModalContent() {
  const p = state.activeProduct;
  if (!p) return;

  const color = p.colors[state.modalColorIdx] || p.colors[0] || { name: 'Padrão', hex: '#D4BE9F' };
  const storage = p.storages[state.modalStorageIdx] || p.storages[0];

  const isEncomenda = (p.availability || '').toLowerCase().includes('encomenda');
  const availLabel = isEncomenda ? 'Por encomenda' : (p.availability || 'Pronta entrega');

  document.getElementById('modalTopTag').textContent = `${p.condition} • ${availLabel}`;
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalSubtitle').textContent = p.description || '';

  const stockEl = document.getElementById('modalStockBadge');
  stockEl.textContent = `● ${availLabel}`;
  stockEl.className = `stock-badge ${isEncomenda ? 'on-order' : 'in-stock'}`;

  const images = getProductImages(p);
  const hasCarousel = images.length > 1;
  const safeImgIdx = hasCarousel ? ((state.modalImageIdx % images.length) + images.length) % images.length : 0;

  const modalIllust = document.getElementById('modalIllustration');
  modalIllust.className = `product-modal-illustration ${images.length > 0 ? 'is-photo' : ''}`;
  modalIllust.innerHTML = renderProductVisual(p, color.hex, safeImgIdx);
  document.getElementById('modalSelectedColorLabel').textContent = `Cor: ${color.name}`;

  const prevBtn = document.getElementById('modalPrevImgBtn');
  const nextBtn = document.getElementById('modalNextImgBtn');
  const counterEl = document.getElementById('modalImageCounter');
  const thumbsEl = document.getElementById('modalThumbs');

  if (prevBtn) prevBtn.classList.toggle('hidden', !hasCarousel);
  if (nextBtn) nextBtn.classList.toggle('hidden', !hasCarousel);
  if (counterEl) {
    counterEl.classList.toggle('hidden', !hasCarousel);
    counterEl.textContent = `${safeImgIdx + 1} / ${images.length}`;
  }
  if (thumbsEl) {
    thumbsEl.classList.toggle('hidden', !hasCarousel);
    thumbsEl.innerHTML = hasCarousel
      ? images
          .map(
            (url, idx) => `
          <button
            type="button"
            class="modal-thumb-btn ${idx === safeImgIdx ? 'active' : ''}"
            onclick="setModalImage(${idx})"
            aria-label="Ver foto ${idx + 1}"
          >
            <img src="${escapeHtml(url)}" alt="${escapeHtml(p.name)} foto ${idx + 1}" />
          </button>
        `
          )
          .join('')
      : '';
  }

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

  document.getElementById('modalMainPrice').textContent = `${formatBRL(storage.price)} no PIX`;
  document.getElementById('modalSubPrice').textContent = 'em até 18x com juros da maquininha';
}

function setModalColor(idx) {
  state.modalColorIdx = idx;
  if (state.activeProduct) state.cardColorIndex[state.activeProduct.id] = idx;
  renderProductModalContent();
  renderProductsGrid();
}

function setModalStorage(idx) {
  state.modalStorageIdx = idx;
  renderProductModalContent();
}

function handleWhatsAppProduct() {
  const p = state.activeProduct;
  if (!p) return;
  const color = p.colors[state.modalColorIdx] || p.colors[0];
  const storage = p.storages[state.modalStorageIdx] || p.storages[0];
  const payText = `${formatBRL(storage.price)} no PIX`;

  const condDetail = p.condition === 'Seminovo' && p.battery ? `${p.condition} (Bateria ${p.battery}%)` : p.condition;
  const msg = `Olá, ${state.settings.storeName}! Tenho interesse no ${p.name} (${storage.size}) na cor ${color.name} — Condição: ${condDetail}. Valor: ${payText}. Está disponível?`;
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
  const availabilityFilterEl = document.getElementById('availabilityFilter');
  if (availabilityFilterEl) {
    availabilityFilterEl.addEventListener('change', (e) => {
      state.availability = e.target.value;
      renderProductsGrid();
    });
  }

  document.getElementById('lineFilter').addEventListener('change', (e) => {
    state.line = e.target.value;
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

  // Swipe touch no carrossel do modal
  const modalVisualBox = document.getElementById('modalVisualBox');
  if (modalVisualBox) {
    let modalTouchX = 0;
    modalVisualBox.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length > 0) modalTouchX = e.touches[0].clientX;
    }, { passive: true });
    modalVisualBox.addEventListener('touchend', (e) => {
      if (!e.changedTouches || e.changedTouches.length === 0) return;
      const diff = e.changedTouches[0].clientX - modalTouchX;
      if (Math.abs(diff) >= 35) {
        stepModalImage(diff < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  // Fechar modais com ESC e navegar fotos com setas
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['productModal', 'tradeInModal'].forEach(closeModal);
    } else if (state.activeProduct && !document.getElementById('productModal').classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') stepModalImage(-1);
      if (e.key === 'ArrowRight') stepModalImage(1);
    }
  });
});
