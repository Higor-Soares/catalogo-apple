/* ==========================================================================
   LZiPhones — Lógica do Painel Administrativo (admin.html)
   ========================================================================== */

const SESSION_UNLOCK_KEY = 'lziphones_admin_unlocked_session';

const adminState = {
  tab: 'dashboard', // 'dashboard' | 'products' | 'hero' | 'settings'
  products: [],
  settings: null,

  // Filtros da aba Produtos
  search: '',
  category: 'Todos',
  condition: 'Todos',
  availability: 'Todos',

  // Estado do Editor de Produto
  editorImageMode: 'upload', // 'svg' | 'url' | 'upload'
  editorImages: [],
  editorColors: [],
};

let adminToastTimer = null;

const TAB_META = {
  dashboard: { kicker: 'Gestão de Catálogo', title: 'Visão Geral' },
  products: { kicker: 'Estoque & Preços', title: 'Produtos' },
  hero: { kicker: 'Vitrine Principal', title: 'Destaque Hero' },
  settings: { kicker: 'Preferências da Loja', title: 'Configurações' },
};

// ==================== PERSISTÊNCIA ====================
function loadAdminData() {
  adminState.products = loadStoredProducts();
  adminState.settings = loadStoredSettings();
}

function persistProducts() {
  const ok = saveStoredProducts(adminState.products);
  if (!ok) {
    showAppToast('Armazenamento cheio. Use uma imagem menor ou ilustração automática.');
  }
}

function persistSettings() {
  saveStoredSettings(adminState.settings);
}

// ==================== SEGURANÇA (PIN) ====================
function checkPinLock() {
  const hasPin = Boolean(adminState.settings.adminPin && /^\d{4}$/.test(adminState.settings.adminPin));
  const unlocked = sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1';
  const lockScreen = document.getElementById('pinLockScreen');
  const lockBtn = document.getElementById('lockAdminBtn');

  lockBtn.classList.toggle('hidden', !hasPin);

  if (hasPin && !unlocked) {
    lockScreen.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const input = document.getElementById('pinUnlockInput');
      if (input) input.focus();
    }, 60);
  } else {
    lockScreen.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function handlePinUnlock(e) {
  e.preventDefault();
  const input = document.getElementById('pinUnlockInput');
  const err = document.getElementById('pinErrorMsg');
  if (input.value.trim() === adminState.settings.adminPin) {
    sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
    err.classList.add('hidden');
    input.value = '';
    checkPinLock();
    showAppToast('Painel desbloqueado!');
  } else {
    err.classList.remove('hidden');
    input.value = '';
    input.focus();
  }
}

function lockAdminPanel() {
  sessionStorage.removeItem(SESSION_UNLOCK_KEY);
  checkPinLock();
}

// ==================== IDENTIDADE VISUAL NO ADMIN ====================
function applyAdminBranding() {
  const name = adminState.settings.storeName || 'LZiPhones';
  const sidebarNameEl = document.getElementById('sidebarStoreName');
  if (/^lz/i.test(name.trim())) {
    sidebarNameEl.innerHTML = `<span class="brand-serif">${escapeHtml(name.trim().slice(0, 2))}</span>${escapeHtml(name.trim().slice(2))}`;
  } else {
    sidebarNameEl.textContent = name;
  }
  document.getElementById('sidebarProductsBadge').textContent = String(adminState.products.length);
  document.title = `${name} — Painel Administrativo`;
}

// ==================== NAVEGAÇÃO ENTRE ABAS ====================
function switchAdminTab(tab) {
  if (!TAB_META[tab]) return;
  adminState.tab = tab;

  // Alterna painéis
  Object.keys(TAB_META).forEach((key) => {
    document.getElementById(`tab-${key}`).classList.toggle('hidden', key !== tab);
  });

  // Atualiza estado ativo na sidebar e mobile nav
  document.querySelectorAll('.sidebar-nav-btn, .mobile-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  // Atualiza cabeçalho
  document.getElementById('topbarKicker').textContent = TAB_META[tab].kicker;
  document.getElementById('topbarTitle').textContent = TAB_META[tab].title;

  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentTab() {
  applyAdminBranding();
  if (adminState.tab === 'dashboard') renderDashboard();
  if (adminState.tab === 'products') renderProductsSection();
  if (adminState.tab === 'hero') renderHeroSection();
  if (adminState.tab === 'settings') renderSettingsSection();
}

function jumpToCategoryProducts(cat) {
  adminState.category = cat;
  document.getElementById('adminCategoryFilter').value = cat;
  switchAdminTab('products');
}

// ==================== ABA 1: VISÃO GERAL (DASHBOARD) ====================
function renderDashboard() {
  const products = adminState.products;
  const total = products.length;
  const lacrados = products.filter((p) => p.condition === 'Lacrado').length;
  const seminovosList = products.filter((p) => p.condition === 'Seminovo');
  const seminovos = seminovosList.length;
  const pronta = products.filter((p) => p.availability === 'Pronta entrega').length;

  const totalVariants = products.reduce((sum, p) => sum + (p.storages ? p.storages.length : 0), 0);
  const avgBattery =
    seminovos > 0
      ? Math.round(seminovosList.reduce((sum, p) => sum + Number(p.battery || 90), 0) / seminovos)
      : null;

  const minPrices = products
    .filter((p) => !isProductOnOrder(p) && p.storages && p.storages.length > 0)
    .map((p) => Math.min(...p.storages.map((s) => Number(s.price) || 0)))
    .filter((price) => price > 0);
  const avgPix = minPrices.length > 0 ? Math.round(minPrices.reduce((a, b) => a + b, 0) / minPrices.length) : 0;

  document.getElementById('dashboardKpis').innerHTML = [
    {
      label: 'Total de Produtos',
      value: total,
      cls: '',
      hint: `${totalVariants} opções de capacidade`,
    },
    {
      label: 'Lacrados',
      value: lacrados,
      cls: 'blue',
      hint: total > 0 ? `${Math.round((lacrados / total) * 100)}% do catálogo` : '0% do catálogo',
    },
    {
      label: 'Seminovos',
      value: seminovos,
      cls: 'emerald',
      hint: avgBattery ? `Bateria média de ${avgBattery}%` : 'Nenhum cadastrado',
    },
    {
      label: 'Pronta Entrega',
      value: pronta,
      cls: '',
      hint: `Ticket médio PIX: ${formatBRL(avgPix)}`,
    },
  ]
    .map(
      (c) => `
      <div class="summary-card-rich">
        <span class="summary-label">${c.label}</span>
        <div class="summary-value ${c.cls}">${c.value}</div>
        <span class="summary-hint">${c.hint}</span>
      </div>
    `
    )
    .join('');

  // Distribuição por linha
  document.getElementById('categoryDistributionList').innerHTML = PRODUCT_CATEGORIES.map((cat) => {
    const count = products.filter((p) => p.category === cat).length;
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    return `
      <button type="button" class="dist-row" onclick="jumpToCategoryProducts('${escapeHtml(cat)}')">
        <div class="dist-row-head">
          <span>${escapeHtml(cat)}</span>
          <span class="dist-row-count">${count} ${count === 1 ? 'modelo' : 'modelos'} (${pct}%)</span>
        </div>
        <div class="dist-bar-track">
          <div class="dist-bar-fill" style="width: ${pct}%;"></div>
        </div>
      </button>
    `;
  }).join('');

  // Destaque atual no Hero
  const heroBox = document.getElementById('dashboardHeroCard');
  if (products.length === 0) {
    heroBox.innerHTML = `
      <p class="empty-subtitle">Nenhum produto cadastrado ainda.</p>
      <button type="button" class="btn btn-primary btn-sm" onclick="openProductEditor()">+ Cadastrar produto</button>
    `;
    return;
  }

  const featured = products.find((p) => p.featured) || products[0];
  const featuredOnOrder = isProductOnOrder(featured);
  const minP = Math.min(...featured.storages.map((s) => Number(s.price) || 0));
  const firstColor = featured.colors[0] || { hex: '#D4BE9F' };

  heroBox.innerHTML = `
    <div class="dash-hero-visual">
      ${renderProductVisual(featured, firstColor.hex)}
    </div>
    <div>
      <div class="dash-hero-name">${escapeHtml(featured.name)}</div>
      <div class="dash-hero-meta">${escapeHtml(featured.condition)} • ${escapeHtml(featured.availability)}</div>
      <div class="dash-hero-price ${featuredOnOrder ? 'admin-price-consult' : ''}">
        ${featuredOnOrder ? ON_ORDER_PRICE_TEXT : `A partir de ${formatBRL(minP)} <span class="card-pix-tag">PIX</span>`}
      </div>
    </div>
    <div class="dash-hero-actions">
      <button type="button" class="btn btn-white btn-sm btn-flex" onclick="openProductEditor('${escapeHtml(featured.id)}')">Editar</button>
      <button type="button" class="btn btn-primary btn-sm btn-flex" onclick="switchAdminTab('hero')">Trocar</button>
    </div>
  `;
}

// ==================== ABA 2: PRODUTOS ====================
function renderProductsSection() {
  const filtered = adminState.products.filter((p) => {
    if (adminState.category !== 'Todos' && p.category !== adminState.category) return false;
    if (adminState.condition !== 'Todos' && p.condition !== adminState.condition) return false;
    if (adminState.availability !== 'Todos' && p.availability !== adminState.availability) return false;

    if (adminState.search.trim() !== '') {
      const q = adminState.search.trim().toLowerCase();
      const matchName = (p.name || '').toLowerCase().includes(q);
      const matchCat = (p.category || '').toLowerCase().includes(q);
      const matchColor = (p.colors || []).some((c) => c.name.toLowerCase().includes(q));
      const matchStorage = (p.storages || []).some((s) => s.size.toLowerCase().includes(q));
      if (!matchName && !matchCat && !matchColor && !matchStorage) return false;
    }
    return true;
  });

  const countEl = document.getElementById('adminProductsCount');
  countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`;

  const hasFilters =
    adminState.search.trim() !== '' ||
    adminState.category !== 'Todos' ||
    adminState.condition !== 'Todos' ||
    adminState.availability !== 'Todos';
  document.getElementById('adminClearFiltersBtn').classList.toggle('hidden', !hasFilters);

  const tbody = document.getElementById('adminTableBody');
  const mobileList = document.getElementById('adminMobileList');
  const empty = document.getElementById('adminEmptyState');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    mobileList.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  // Tabela Desktop
  tbody.innerHTML = filtered
    .map((p) => {
      const isEncomenda = isProductOnOrder(p);
      const prices = p.storages.map((s) => Number(s.price) || 0);
      const minP = Math.min(...prices);
      const maxP = Math.max(...prices);
      const priceRange = isEncomenda
        ? ON_ORDER_PRICE_TEXT
        : minP === maxP
          ? formatBRL(minP)
          : `${formatBRL(minP)} – ${formatBRL(maxP)}`;
      const firstColor = p.colors[0] || { hex: '#D4BE9F' };
      const inStock = !isEncomenda;

      return `
        <tr>
          <td>
            <div class="admin-prod-cell">
              <button
                type="button"
                class="hero-star-btn ${p.featured ? 'active' : ''}"
                onclick="setHeroProduct('${escapeHtml(p.id)}')"
                title="${p.featured ? 'Produto em destaque no Hero' : 'Definir como destaque no Hero'}"
                aria-label="Destacar ${escapeHtml(p.name)} no Hero"
              >
                <svg class="icon-sm" fill="${p.featured ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </button>
              <div class="admin-thumb">
                ${renderProductVisual(p, firstColor.hex)}
              </div>
              <div>
                <div class="admin-prod-name">
                  ${escapeHtml(p.name)}
                  ${p.featured ? '<span class="hero-tag-mini">Hero</span>' : ''}
                </div>
                <div class="admin-prod-sub">${p.colors.map((c) => escapeHtml(c.name)).slice(0, 2).join(', ')}${p.colors.length > 2 ? ` +${p.colors.length - 2}` : ''}</div>
              </div>
            </div>
          </td>
          <td class="admin-muted-cell">${escapeHtml(p.category)}</td>
          <td>
            <span class="admin-cond-pill ${p.condition === 'Seminovo' ? 'seminovo' : ''}">
              ${escapeHtml(p.condition)}${p.condition === 'Seminovo' && p.battery ? ` (${p.battery}%)` : ''}
            </span>
          </td>
          <td>
            <button
              type="button"
              onclick="toggleProductAvailability('${escapeHtml(p.id)}')"
              class="avail-toggle-pill ${inStock ? 'in-stock' : 'on-order'}"
              title="Clique para alternar disponibilidade"
            >
              <span class="avail-dot"></span>
              ${escapeHtml(p.availability)}
            </button>
          </td>
          <td class="admin-price-cell ${isEncomenda ? 'admin-price-consult' : ''}">${priceRange}</td>
          <td class="admin-variants-cell">${p.storages.length} cap. • ${p.colors.length} cores${getProductImages(p).length > 0 ? ` • ${getProductImages(p).length} ${getProductImages(p).length === 1 ? 'foto' : 'fotos'}` : ''}</td>
          <td class="text-right">
            <div class="admin-row-actions">
              <button type="button" onclick="openProductEditor('${escapeHtml(p.id)}')" class="action-chip edit">Editar</button>
              <button type="button" onclick="duplicateProduct('${escapeHtml(p.id)}')" class="action-chip dup">Duplicar</button>
              <button type="button" onclick="confirmDeleteProduct('${escapeHtml(p.id)}')" class="action-chip del">Remover</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');

  // Cards Mobile
  mobileList.innerHTML = filtered
    .map((p) => {
      const isEncomenda = isProductOnOrder(p);
      const minP = Math.min(...p.storages.map((s) => Number(s.price) || 0));
      const firstColor = p.colors[0] || { hex: '#D4BE9F' };
      const inStock = !isEncomenda;

      return `
        <div class="admin-mobile-card">
          <div class="admin-mobile-top">
            <div class="admin-mobile-thumb">
              ${renderProductVisual(p, firstColor.hex)}
            </div>
            <div class="admin-mobile-info">
              <div class="admin-mobile-title-row">
                <h3 class="admin-mobile-title">${escapeHtml(p.name)}</h3>
                ${p.featured ? '<span class="hero-tag-mini">Hero</span>' : ''}
              </div>
              <p class="admin-mobile-meta">${escapeHtml(p.category)} • ${escapeHtml(p.condition)}${p.battery ? ` ${p.battery}%` : ''}</p>
              <div style="display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap;">
                <span class="admin-mobile-price ${isEncomenda ? 'admin-price-consult' : ''}" style="margin-top:0;">
                  ${isEncomenda ? ON_ORDER_PRICE_TEXT : `${formatBRL(minP)} PIX`}
                </span>
                <button type="button" onclick="toggleProductAvailability('${escapeHtml(p.id)}')" class="avail-toggle-pill ${inStock ? 'in-stock' : 'on-order'}">
                  <span class="avail-dot"></span>
                  ${escapeHtml(p.availability)}
                </button>
              </div>
            </div>
          </div>
          <div class="admin-mobile-actions">
            <button type="button" onclick="openProductEditor('${escapeHtml(p.id)}')" class="admin-mobile-btn edit">Editar</button>
            <button type="button" onclick="duplicateProduct('${escapeHtml(p.id)}')" class="admin-mobile-btn">Duplicar</button>
            <button type="button" onclick="confirmDeleteProduct('${escapeHtml(p.id)}')" class="admin-mobile-btn del">Remover</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function resetAdminFilters() {
  adminState.search = '';
  adminState.category = 'Todos';
  adminState.condition = 'Todos';
  adminState.availability = 'Todos';
  document.getElementById('adminSearchInput').value = '';
  document.getElementById('adminCategoryFilter').value = 'Todos';
  document.getElementById('adminConditionFilter').value = 'Todos';
  document.getElementById('adminAvailabilityFilter').value = 'Todos';
  renderProductsSection();
}

function setHeroProduct(id) {
  const target = adminState.products.find((p) => p.id === id);
  if (!target) return;
  adminState.products.forEach((p) => {
    p.featured = p.id === id;
  });
  persistProducts();
  renderCurrentTab();
  showAppToast(`"${target.name}" definido como destaque no Hero!`);
}

function toggleProductAvailability(id) {
  const p = adminState.products.find((item) => item.id === id);
  if (!p) return;
  const nextAvailability = p.availability === 'Pronta entrega' ? 'Por encomenda' : 'Pronta entrega';
  if (nextAvailability === 'Pronta entrega') {
    const hasValidPrices = Array.isArray(p.storages) && p.storages.some((s) => Number(s.price) > 0);
    if (!hasValidPrices) {
      openProductEditor(p.id);
      document.getElementById('editAvailability').value = 'Pronta entrega';
      togglePriceFieldsByAvailability();
      renderEditorLivePreview();
      showAppToast('Informe o preço PIX antes de mudar para Pronta entrega.');
      return;
    }
  }
  p.availability = nextAvailability;
  persistProducts();
  renderCurrentTab();
  showAppToast(`${p.name}: ${p.availability}`);
}

// ==================== ABA 3: DESTAQUE HERO ====================
function renderHeroSection() {
  const previewWrap = document.getElementById('heroLivePreview');
  const selectorGrid = document.getElementById('heroSelectorGrid');
  const editHeroBtn = document.getElementById('editCurrentHeroBtn');

  if (adminState.products.length === 0) {
    previewWrap.innerHTML = `<p class="empty-subtitle">Cadastre um produto para configurar o banner Hero.</p>`;
    selectorGrid.innerHTML = '';
    editHeroBtn.classList.add('hidden');
    return;
  }

  editHeroBtn.classList.remove('hidden');
  const featured = adminState.products.find((p) => p.featured) || adminState.products[0];
  const featuredOnOrder = isProductOnOrder(featured);
  const minPrice = Math.min(...featured.storages.map((s) => Number(s.price) || 0));
  const firstColor = featured.colors[0] || { hex: '#D4BE9F' };

  editHeroBtn.onclick = () => openProductEditor(featured.id);

  previewWrap.innerHTML = `
    <div class="hero-card">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="hero-badge">
            <span class="hero-badge-dot"></span>
            Destaque • ${escapeHtml(featured.condition)} • ${escapeHtml(featured.availability)}
          </span>
          <h2 class="hero-title">${escapeHtml(featured.name)}</h2>
          <p class="hero-desc">
            ${escapeHtml(featured.description || 'Qualidade e garantia Apple com atendimento personalizado.')}
          </p>
          <div class="hero-price-row">
            ${featuredOnOrder ? `
              <span class="hero-price-value admin-price-consult">${ON_ORDER_PRICE_TEXT}</span>
            ` : `
              <span class="hero-price-label">A partir de</span>
              <span class="hero-price-value">${formatBRL(minPrice)}</span>
              <span class="pix-pill">no PIX</span>
            `}
          </div>
        </div>
        <div class="hero-visual-col">
          <div class="hero-visual-box" style="cursor:default;">
            ${renderProductVisual(featured, firstColor.hex)}
          </div>
        </div>
      </div>
    </div>
  `;

  selectorGrid.innerHTML = adminState.products
    .map((p) => {
      const pOnOrder = isProductOnOrder(p);
      const pMin = Math.min(...p.storages.map((s) => Number(s.price) || 0));
      const pColor = p.colors[0] || { hex: '#D4BE9F' };
      const isHero = p.id === featured.id;
      return `
        <button type="button" class="hero-select-item ${isHero ? 'active' : ''}" onclick="setHeroProduct('${escapeHtml(p.id)}')">
          <div class="hero-select-thumb">
            ${renderProductVisual(p, pColor.hex)}
          </div>
          <div class="hero-select-info">
            <div class="hero-select-name">
              <span>${escapeHtml(p.name)}</span>
              ${isHero ? '<span class="hero-tag-mini">Ativo</span>' : ''}
            </div>
            <div class="hero-select-meta">${escapeHtml(p.category)} • ${escapeHtml(p.condition)}</div>
            <div class="hero-select-price ${pOnOrder ? 'admin-price-consult' : ''}">
              ${pOnOrder ? ON_ORDER_PRICE_TEXT : `A partir de ${formatBRL(pMin)} PIX`}
            </div>
          </div>
        </button>
      `;
    })
    .join('');
}

// ==================== ABA 4: CONFIGURAÇÕES ====================
function renderSettingsSection() {
  const s = adminState.settings;
  document.getElementById('cfgStoreName').value = s.storeName || '';
  document.getElementById('cfgStoreSubtitle').value = s.storeSubtitle || 'Catálogo Oficial';
  document.getElementById('cfgWhatsapp').value = s.whatsapp || '';

  document.getElementById('cfgRate6x').value = s.rates['6x'];
  document.getElementById('cfgRate12x').value = s.rates['12x'];
  document.getElementById('cfgRate18x').value = s.rates['18x'];

  updateWhatsappTestLink();
  updateRatesSimulation();
  updatePinStatusUI();
}

function updateWhatsappTestLink() {
  const digits = (document.getElementById('cfgWhatsapp').value || adminState.settings.whatsapp || '').replace(/\D/g, '');
  const store = document.getElementById('cfgStoreName').value.trim() || adminState.settings.storeName || 'LZiPhones';
  const msg = `Olá, ${store}! Mensagem de teste enviada pelo Painel Administrativo.`;
  document.getElementById('testWhatsappLink').href = `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

function saveGeneralSettings(e) {
  e.preventDefault();
  adminState.settings.storeName = document.getElementById('cfgStoreName').value.trim() || 'LZiPhones';
  adminState.settings.storeSubtitle = document.getElementById('cfgStoreSubtitle').value.trim() || 'Catálogo Oficial';
  adminState.settings.whatsapp = document.getElementById('cfgWhatsapp').value.replace(/\D/g, '') || '5511999999999';
  persistSettings();
  applyAdminBranding();
  updateWhatsappTestLink();
  showAppToast('Identidade e WhatsApp salvos!');
}

function updateRatesSimulation() {
  const base = 5000;
  const r6 = Number(document.getElementById('cfgRate6x').value) || 0;
  const r12 = Number(document.getElementById('cfgRate12x').value) || 0;
  const r18 = Number(document.getElementById('cfgRate18x').value) || 0;

  const sims = [
    { label: '6x', count: 6, rate: r6 / 100 },
    { label: '12x', count: 12, rate: r12 / 100 },
    { label: '18x', count: 18, rate: r18 / 100 },
  ];

  document.getElementById('ratesPreviewValues').innerHTML = sims
    .map((item) => {
      const total = base * (1 + item.rate);
      const parc = total / item.count;
      return `
        <div class="rate-sim-chip">
          <strong>${item.label} ${formatBRLDecimal(parc)}</strong>
          <span>Total ${formatBRL(Math.round(total))}</span>
        </div>
      `;
    })
    .join('');
}

function savePaymentRates(e) {
  e.preventDefault();
  adminState.settings.rates = {
    '6x': Math.max(0, Number(document.getElementById('cfgRate6x').value) || 0),
    '12x': Math.max(0, Number(document.getElementById('cfgRate12x').value) || 0),
    '18x': Math.max(0, Number(document.getElementById('cfgRate18x').value) || 0),
  };
  persistSettings();
  updateRatesSimulation();
  showAppToast('Taxas de parcelamento atualizadas na loja!');
}

function resetDefaultRates() {
  document.getElementById('cfgRate6x').value = DEFAULT_SETTINGS.rates['6x'];
  document.getElementById('cfgRate12x').value = DEFAULT_SETTINGS.rates['12x'];
  document.getElementById('cfgRate18x').value = DEFAULT_SETTINGS.rates['18x'];
  adminState.settings.rates = { ...DEFAULT_SETTINGS.rates };
  persistSettings();
  updateRatesSimulation();
  showAppToast('Taxas restauradas para o padrão.');
}

function updatePinStatusUI() {
  const hasPin = Boolean(adminState.settings.adminPin && /^\d{4}$/.test(adminState.settings.adminPin));
  const badge = document.getElementById('pinStatusBadge');
  const removeBtn = document.getElementById('removePinBtn');
  badge.textContent = hasPin ? 'PIN ativo (4 dígitos)' : 'PIN desativado';
  badge.className = `pin-status-badge ${hasPin ? 'on' : 'off'}`;
  removeBtn.classList.toggle('hidden', !hasPin);
  document.getElementById('lockAdminBtn').classList.toggle('hidden', !hasPin);
}

function saveAdminPin(e) {
  e.preventDefault();
  const val = document.getElementById('cfgAdminPin').value.trim();
  if (!/^\d{4}$/.test(val)) {
    showAppToast('Digite exatamente 4 números para o PIN.');
    return;
  }
  adminState.settings.adminPin = val;
  persistSettings();
  sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
  document.getElementById('cfgAdminPin').value = '';
  updatePinStatusUI();
  showAppToast('PIN de segurança ativado!');
}

function removeAdminPin() {
  adminState.settings.adminPin = '';
  persistSettings();
  sessionStorage.removeItem(SESSION_UNLOCK_KEY);
  document.getElementById('cfgAdminPin').value = '';
  updatePinStatusUI();
  showAppToast('PIN de segurança removido.');
}

// ==================== BACKUP JSON & RESTAURAÇÃO ====================
function exportCatalogJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    settings: adminState.settings,
    products: adminState.products,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `catalogo-iphone-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showAppToast('Backup JSON exportado!');
}

function handleImportCatalogJson(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      const importedProducts = Array.isArray(parsed) ? parsed : parsed.products;
      if (!Array.isArray(importedProducts) || importedProducts.length === 0) {
        showAppToast('Arquivo JSON inválido ou sem produtos.');
        return;
      }
      adminState.products = importedProducts.map((p) => {
        const images = getProductImages(p);
        return {
          ...p,
          category: normalizeProductCategory(p.category, p.name),
          availability: normalizeProductAvailability(p.availability),
          images,
          imageUrl: images[0] || '',
        };
      });
      if (parsed.settings && typeof parsed.settings === 'object') {
        adminState.settings = {
          ...DEFAULT_SETTINGS,
          ...parsed.settings,
          rates: { ...DEFAULT_SETTINGS.rates, ...(parsed.settings.rates || {}) },
        };
        persistSettings();
      }
      persistProducts();
      renderCurrentTab();
      showAppToast(`${importedProducts.length} produtos importados com sucesso!`);
    } catch (err) {
      showAppToast('Erro ao ler o arquivo JSON.');
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}

function confirmRestoreDefaults() {
  openConfirmModal(
    'Restaurar catálogo padrão?',
    `Todos os produtos atuais serão substituídos pelos ${DEFAULT_PRODUCTS.length} modelos iniciais de demonstração.`,
    () => {
      adminState.products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
      persistProducts();
      renderCurrentTab();
      showAppToast('Catálogo padrão restaurado!');
    }
  );
}

// ==================== EDITOR DE PRODUTO + PREVIEW AO VIVO ====================
function openProductEditor(productId = null) {
  const isEdit = Boolean(productId);
  const product = isEdit ? adminState.products.find((p) => p.id === productId) : null;

  document.getElementById('editorModalTitle').textContent = isEdit ? 'Editar Produto' : 'Novo Produto';
  document.getElementById('editProductId').value = product ? product.id : '';
  document.getElementById('editName').value = product ? product.name : '';
  document.getElementById('editCategory').value = product ? normalizeProductCategory(product.category, product.name) : 'iPhone 16';
  document.getElementById('editCondition').value = product ? product.condition : 'Lacrado';
  document.getElementById('editBattery').value = product && product.battery ? product.battery : 95;
  document.getElementById('editAvailability').value = product ? product.availability : 'Pronta entrega';
  document.getElementById('editFeatured').checked = product ? Boolean(product.featured) : false;
  document.getElementById('editDescription').value = product ? product.description || '' : '';
  toggleBatteryField();

  // Fotos (Carrossel)
  adminState.editorImages = product ? [...getProductImages(product)] : [];
  document.getElementById('editImageUrl').value = '';
  document.getElementById('editImageFile').value = '';

  if (adminState.editorImages.length > 0) {
    const firstIsData = adminState.editorImages[0].startsWith('data:');
    setEditorImageMode(firstIsData ? 'upload' : 'url');
  } else {
    setEditorImageMode('upload');
  }
  renderEditorPhotosGallery();

  // Armazenamentos
  const storageContainer = document.getElementById('storageRowsContainer');
  storageContainer.innerHTML = '';
  const storages = product && product.storages.length > 0 ? product.storages : [{ size: '128GB', price: 5490 }];
  storages.forEach((s) => addStorageRow(s.size, s.price > 0 ? s.price : ''));
  togglePriceFieldsByAvailability();

  // Cores
  adminState.editorColors =
    product && product.colors.length > 0
      ? JSON.parse(JSON.stringify(product.colors))
      : [{ name: 'Titânio Natural', hex: '#B9B5AE' }];
  renderEditorColors();
  renderEditorLivePreview();

  openModal('editorModal');
}

function toggleBatteryField() {
  const isSemi = document.getElementById('editCondition').value === 'Seminovo';
  document.getElementById('editBatteryWrap').classList.toggle('hidden', !isSemi);
}

function togglePriceFieldsByAvailability() {
  const availability = document.getElementById('editAvailability').value || 'Pronta entrega';
  const isEncomenda = availability.toLowerCase().includes('encomenda');
  const labelEl = document.getElementById('storageSubsectionLabel');
  const hintEl = document.getElementById('storageOnOrderHint');

  if (labelEl) {
    labelEl.textContent = isEncomenda
      ? 'Armazenamento / Versão *'
      : 'Armazenamento / Versão e Preços (PIX) *';
  }
  if (hintEl) {
    hintEl.classList.toggle('hidden', !isEncomenda);
  }

  document.querySelectorAll('#storageRowsContainer .storage-price').forEach((input) => {
    input.classList.toggle('hidden', isEncomenda);
    input.required = !isEncomenda;
    input.disabled = isEncomenda;
  });
}

function setEditorImageMode(mode) {
  adminState.editorImageMode = mode;
  ['svg', 'url', 'upload'].forEach((m) => {
    const btn = document.getElementById(`imgMode${m.charAt(0).toUpperCase() + m.slice(1)}`);
    if (btn) btn.classList.toggle('active', m === mode);
  });
  document.getElementById('imgUrlBox').classList.toggle('hidden', mode !== 'url');
  document.getElementById('imgUploadBox').classList.toggle('hidden', mode !== 'upload');
  if (mode === 'svg') {
    adminState.editorImages = [];
  }
  renderEditorPhotosGallery();
}

function handleImageUpload(e) {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;

  let processed = 0;
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        let w = img.width;
        let h = img.height;
        if (w > h && w > maxDim) {
          h = (h * maxDim) / w;
          w = maxDim;
        } else if (h > maxDim) {
          w = (w * maxDim) / h;
          h = maxDim;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/webp', 0.78);
        adminState.editorImages.push(dataUrl);
        processed += 1;
        if (processed === files.length) {
          renderEditorPhotosGallery();
          showAppToast(
            files.length === 1
              ? 'Foto adicionada ao carrossel!'
              : `${files.length} fotos adicionadas ao carrossel!`
          );
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  e.target.value = '';
}

function addImageUrlToGallery() {
  const input = document.getElementById('editImageUrl');
  const url = input.value.trim();
  if (!url) {
    showAppToast('Cole a URL da imagem antes de adicionar.');
    return;
  }
  adminState.editorImages.push(url);
  input.value = '';
  renderEditorPhotosGallery();
  showAppToast('Foto adicionada ao carrossel!');
}

function moveEditorImage(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= adminState.editorImages.length) return;
  const copy = [...adminState.editorImages];
  const [item] = copy.splice(idx, 1);
  copy.splice(target, 0, item);
  adminState.editorImages = copy;
  renderEditorPhotosGallery();
}

function removeEditorImage(idx) {
  adminState.editorImages.splice(idx, 1);
  renderEditorPhotosGallery();
}

function renderEditorPhotosGallery() {
  const wrap = document.getElementById('editorGalleryWrap');
  const gallery = document.getElementById('editorPhotosGallery');
  const countEl = document.getElementById('editorPhotosCount');
  const images = adminState.editorImages;

  if (countEl) {
    countEl.textContent =
      images.length === 0
        ? 'Ilustração automática'
        : `${images.length} ${images.length === 1 ? 'foto' : 'fotos no carrossel'}`;
  }

  if (images.length === 0) {
    wrap.classList.add('hidden');
    gallery.innerHTML = '';
  } else {
    wrap.classList.remove('hidden');
    gallery.innerHTML = images
      .map(
        (src, idx) => `
      <div class="admin-photo-item ${idx === 0 ? 'is-cover' : ''}">
        <span class="admin-photo-badge">${idx === 0 ? 'Capa' : `#${idx + 1}`}</span>
        <img src="${escapeHtml(src)}" alt="Foto ${idx + 1}" class="admin-photo-thumb" />
        <div class="admin-photo-controls">
          <button
            type="button"
            class="admin-photo-ctrl-btn"
            onclick="moveEditorImage(${idx}, -1)"
            title="Mover para esquerda"
            ${idx === 0 ? 'disabled style="opacity:0.3;cursor:default;"' : ''}
          >‹</button>
          <button
            type="button"
            class="admin-photo-ctrl-btn"
            onclick="moveEditorImage(${idx}, 1)"
            title="Mover para direita"
            ${idx === images.length - 1 ? 'disabled style="opacity:0.3;cursor:default;"' : ''}
          >›</button>
          <button
            type="button"
            class="admin-photo-ctrl-btn del"
            onclick="removeEditorImage(${idx})"
            title="Remover foto"
            aria-label="Remover foto ${idx + 1}"
          >&times;</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  renderEditorLivePreview();
}

function clearCustomImage() {
  adminState.editorImages = [];
  document.getElementById('editImageUrl').value = '';
  document.getElementById('editImageFile').value = '';
  setEditorImageMode('svg');
}

function addStorageRow(size = '', price = '') {
  const container = document.getElementById('storageRowsContainer');
  const availability = document.getElementById('editAvailability').value || 'Pronta entrega';
  const isEncomenda = availability.toLowerCase().includes('encomenda');
  const priceVal = Number(price) > 0 ? price : '';
  const row = document.createElement('div');
  row.className = 'storage-row';
  row.innerHTML = `
    <input type="text" required placeholder="Ex: 256GB" value="${escapeHtml(size)}" oninput="renderEditorLivePreview()" class="storage-size field-input" />
    <input type="number" ${isEncomenda ? 'disabled' : 'required'} min="1" step="1" placeholder="Preço PIX (R$)" value="${escapeHtml(priceVal)}" oninput="renderEditorLivePreview()" class="storage-price field-input ${isEncomenda ? 'hidden' : ''}" />
    <button type="button" onclick="removeStorageRow(this)" class="btn-remove-row" title="Remover linha" aria-label="Remover opção de armazenamento">
      <svg class="icon-sm" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  `;
  container.appendChild(row);
  renderEditorLivePreview();
}

function removeStorageRow(btn) {
  const container = document.getElementById('storageRowsContainer');
  if (container.children.length <= 1) {
    showAppToast('Mantenha pelo menos uma opção de armazenamento.');
    return;
  }
  btn.closest('.storage-row').remove();
  renderEditorLivePreview();
}

function renderEditorColors() {
  document.getElementById('appleColorPresets').innerHTML = APPLE_COLOR_PRESETS.map((preset) => {
    const isSelected = adminState.editorColors.some((c) => c.name === preset.name);
    return `
      <button
        type="button"
        onclick="togglePresetColor('${escapeHtml(preset.name)}', '${escapeHtml(preset.hex)}')"
        class="preset-color-btn ${isSelected ? 'active' : ''}"
      >
        <span class="preset-dot" style="background-color: ${escapeHtml(preset.hex)};"></span>
        ${escapeHtml(preset.name)}
      </button>
    `;
  }).join('');

  document.getElementById('selectedColorsChips').innerHTML = adminState.editorColors
    .map(
      (c, idx) => `
      <span class="selected-color-chip">
        <span class="preset-dot" style="background-color: ${escapeHtml(c.hex)};"></span>
        ${escapeHtml(c.name)}
        <button type="button" onclick="removeEditorColor(${idx})" class="selected-color-remove" aria-label="Remover cor ${escapeHtml(c.name)}">&times;</button>
      </span>
    `
    )
    .join('');

  renderEditorLivePreview();
}

function togglePresetColor(name, hex) {
  const idx = adminState.editorColors.findIndex((c) => c.name === name);
  if (idx >= 0) {
    if (adminState.editorColors.length === 1) {
      showAppToast('Selecione pelo menos uma cor.');
      return;
    }
    adminState.editorColors.splice(idx, 1);
  } else {
    adminState.editorColors.push({ name, hex });
  }
  renderEditorColors();
}

function addCustomColor() {
  const nameInput = document.getElementById('customColorName');
  const name = nameInput.value.trim();
  const hex = document.getElementById('customColorHex').value;
  if (!name) {
    showAppToast('Digite o nome da cor personalizada.');
    return;
  }
  adminState.editorColors.push({ name, hex });
  nameInput.value = '';
  renderEditorColors();
}

function removeEditorColor(idx) {
  if (adminState.editorColors.length <= 1) {
    showAppToast('O produto precisa ter ao menos uma cor.');
    return;
  }
  adminState.editorColors.splice(idx, 1);
  renderEditorColors();
}

function renderEditorLivePreview() {
  const slot = document.getElementById('editorLiveCardPreview');
  if (!slot) return;

  const name = document.getElementById('editName').value.trim() || 'iPhone 16 Pro';
  const category = document.getElementById('editCategory').value || 'iPhone 16';
  const condition = document.getElementById('editCondition').value || 'Lacrado';
  const battery = condition === 'Seminovo' ? Number(document.getElementById('editBattery').value) || 94 : null;
  const availability = document.getElementById('editAvailability').value || 'Pronta entrega';

  const images = [...adminState.editorImages];
  const pendingUrl = adminState.editorImageMode === 'url' ? document.getElementById('editImageUrl').value.trim() : '';
  if (pendingUrl && !images.includes(pendingUrl)) images.push(pendingUrl);

  const storageRows = Array.from(document.querySelectorAll('.storage-row'))
    .map((row) => ({
      size: row.querySelector('.storage-size').value.trim() || '128GB',
      price: Number(row.querySelector('.storage-price').value) || 0,
    }))
    .filter((s) => s.size);

  const baseStorage = storageRows[0] || { size: '128GB', price: 0 };
  const colors = adminState.editorColors.length > 0 ? adminState.editorColors : [{ name: 'Titânio Natural', hex: '#B9B5AE' }];
  const firstColor = colors[0];
  const isSeminovo = condition === 'Seminovo';
  const isEncomenda = availability.toLowerCase().includes('encomenda');

  const mockProduct = { name, category, images, imageUrl: images[0] || '' };

  slot.innerHTML = `
    <article class="product-card">
      <div>
        <div class="card-badges">
          <span class="badge-condition ${isSeminovo ? 'seminovo' : ''}">
            ${isSeminovo && battery ? `Seminovo • ${battery}%` : escapeHtml(condition)}
          </span>
          <span class="badge-availability ${isEncomenda ? 'on-order' : 'in-stock'}">${escapeHtml(availability)}</span>
        </div>

        <div class="card-visual-stage ${images.length > 0 ? 'has-photo' : ''}">
          <div class="card-visual-btn">
            <div class="card-visual-inner ${images.length > 0 ? 'is-photo' : ''}" style="height:210px;">
              ${renderProductVisual(mockProduct, firstColor.hex, 0)}
            </div>
          </div>
          ${images.length > 1 ? `
            <span class="carousel-counter">1/${images.length}</span>
            <div class="carousel-dots">
              ${images.map((_, idx) => `<span class="carousel-dot ${idx === 0 ? 'active' : ''}"></span>`).join('')}
            </div>
          ` : ''}
        </div>

        <div class="card-swatches">
          ${colors
            .map(
              (c, idx) => `
            <span class="swatch-dot ${idx === 0 ? 'active' : ''}" style="background-color: ${escapeHtml(c.hex)};"></span>
          `
            )
            .join('')}
        </div>

        <div class="card-info">
          <h3 class="card-title">${escapeHtml(name)}</h3>
          <p class="card-storage-meta">
            ${escapeHtml(baseStorage.size)}${storageRows.length > 1 ? ` • +${storageRows.length - 1} opções` : ''}
          </p>
        </div>
      </div>

      <div class="card-footer">
        ${isEncomenda ? `
          <div class="card-price card-price-consult">${ON_ORDER_PRICE_TEXT}</div>
        ` : `
          <div class="card-price">
            ${formatBRL(baseStorage.price)}
            <span class="card-pix-tag">PIX</span>
          </div>
          <p class="card-installments">em até 18x com juros da maquininha</p>
        `}
        <div class="card-cta">Ver detalhes</div>
        <div class="card-wa-cta">
          <svg class="icon-wa-sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.031 2C6.51 2 2.02 6.489 2.02 12.011c0 1.766.462 3.49 1.339 5.012L2 22l5.107-1.339a9.953 9.953 0 004.924 1.298h.004c5.52 0 10.01-4.489 10.01-10.011C22.045 6.489 17.555 2 12.031 2zm5.828 14.122c-.245.69-1.43 1.318-1.976 1.398-.498.074-1.147.105-1.852-.118-.428-.136-.978-.32-1.678-.623-2.952-1.275-4.88-4.248-5.028-4.445-.148-.197-1.202-1.599-1.202-3.05 0-1.451.76-2.164 1.03-2.46.27-.295.59-.369.786-.369.197 0 .394.002.566.01.182.009.426-.069.666.508.245.591.836 2.042.91 2.19.074.148.123.32.025.517-.098.197-.148.32-.295.492-.148.172-.31.385-.443.517-.148.148-.301.309-.13.604.172.295.764 1.261 1.641 2.042 1.128 1.006 2.08 1.318 2.375 1.466.295.148.467.123.64-.074.172-.197.738-.861.935-1.156.197-.295.394-.246.664-.148.27.098 1.722.812 2.017.96.295.148.492.221.566.344.074.123.074.713-.172 1.403z" />
          </svg>
          WhatsApp
        </div>
      </div>
    </article>
  `;
}

function saveProductFromEditor(e) {
  e.preventDefault();
  const id = document.getElementById('editProductId').value || `prod-${Date.now()}`;
  const name = document.getElementById('editName').value.trim();
  const category = document.getElementById('editCategory').value;
  const condition = document.getElementById('editCondition').value;
  const battery = condition === 'Seminovo' ? Number(document.getElementById('editBattery').value) : null;
  const availability = document.getElementById('editAvailability').value;
  const featured = document.getElementById('editFeatured').checked;
  const description = document.getElementById('editDescription').value.trim();

  const images = [...adminState.editorImages];
  const pendingUrl = adminState.editorImageMode === 'url' ? document.getElementById('editImageUrl').value.trim() : '';
  if (pendingUrl && !images.includes(pendingUrl)) images.push(pendingUrl);
  const imageUrl = images[0] || '';

  const isEncomenda = availability.toLowerCase().includes('encomenda');
  const storages = Array.from(document.querySelectorAll('.storage-row'))
    .map((row) => ({
      size: row.querySelector('.storage-size').value.trim(),
      price: isEncomenda ? 0 : Number(row.querySelector('.storage-price').value),
    }))
    .filter((s) => s.size && (isEncomenda || s.price > 0));

  if (storages.length === 0) {
    showAppToast(
      isEncomenda
        ? 'Adicione pelo menos uma opção de armazenamento.'
        : 'Adicione pelo menos um armazenamento e preço válido.'
    );
    return;
  }

  if (featured) {
    adminState.products.forEach((p) => {
      p.featured = false;
    });
  }

  const newProduct = {
    id,
    name,
    category,
    condition,
    ...(battery ? { battery } : {}),
    availability,
    featured,
    description,
    imageUrl,
    images,
    colors: JSON.parse(JSON.stringify(adminState.editorColors)),
    storages,
  };

  const existingIdx = adminState.products.findIndex((p) => p.id === id);
  if (existingIdx >= 0) {
    adminState.products[existingIdx] = newProduct;
    showAppToast('Produto atualizado com sucesso!');
  } else {
    adminState.products.unshift(newProduct);
    showAppToast('Novo produto adicionado ao catálogo!');
  }

  persistProducts();
  closeModal('editorModal');
  renderCurrentTab();
}

function duplicateProduct(id) {
  const orig = adminState.products.find((p) => p.id === id);
  if (!orig) return;
  const copy = JSON.parse(JSON.stringify(orig));
  copy.id = `prod-${Date.now()}`;
  copy.name = `${orig.name} (Cópia)`;
  copy.featured = false;
  adminState.products.unshift(copy);
  persistProducts();
  renderCurrentTab();
  showAppToast('Produto duplicado!');
}

function confirmDeleteProduct(id) {
  const p = adminState.products.find((item) => item.id === id);
  if (!p) return;
  openConfirmModal(
    'Remover produto?',
    `Deseja realmente remover "${p.name}" do catálogo? Essa ação não pode ser desfeita.`,
    () => {
      adminState.products = adminState.products.filter((item) => item.id !== id);
      persistProducts();
      renderCurrentTab();
      showAppToast('Produto removido do catálogo.');
    }
  );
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

function openConfirmModal(title, message, onConfirm) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  const btn = document.getElementById('confirmActionBtn');
  btn.onclick = () => {
    closeModal('confirmModal');
    onConfirm();
  };
  openModal('confirmModal');
}

function showAppToast(text) {
  const el = document.getElementById('appToast');
  document.getElementById('appToastText').textContent = text;
  el.classList.remove('hidden');
  clearTimeout(adminToastTimer);
  adminToastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

// ==================== INICIALIZAÇÃO ====================
document.addEventListener('DOMContentLoaded', () => {
  loadAdminData();
  applyAdminBranding();
  checkPinLock();
  renderCurrentTab();

  // Filtros Produtos
  document.getElementById('adminSearchInput').addEventListener('input', (e) => {
    adminState.search = e.target.value;
    renderProductsSection();
  });
  document.getElementById('adminCategoryFilter').addEventListener('change', (e) => {
    adminState.category = e.target.value;
    renderProductsSection();
  });
  document.getElementById('adminConditionFilter').addEventListener('change', (e) => {
    adminState.condition = e.target.value;
    renderProductsSection();
  });
  document.getElementById('adminAvailabilityFilter').addEventListener('change', (e) => {
    adminState.availability = e.target.value;
    renderProductsSection();
  });

  // Atualiza link de teste do WhatsApp enquanto digita
  document.getElementById('cfgWhatsapp').addEventListener('input', updateWhatsappTestLink);
  document.getElementById('cfgStoreName').addEventListener('input', updateWhatsappTestLink);

  // Fechar modais com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['editorModal', 'confirmModal'].forEach(closeModal);
    }
  });
});
