/* ==========================================================================
   LZiPhones — Dados compartilhados, persistência e utilitários (Vitrine + Admin)
   ========================================================================== */

const STORAGE_KEY_PRODUCTS = 'lziphones_catalog_products_v1';
const STORAGE_KEY_SETTINGS = 'lziphones_catalog_settings_v1';

const PRODUCT_CATEGORIES = ['iPhone 16', 'iPhone 15', 'iPhone 14', 'iPhone 13'];

const ON_ORDER_PRICE_TEXT = 'Consultar preço com vendedor';

const APPLE_COLOR_PRESETS = [
  { name: 'Titânio Deserto', hex: '#D4BE9F' },
  { name: 'Titânio Natural', hex: '#B9B5AE' },
  { name: 'Titânio Preto', hex: '#3A3A3D' },
  { name: 'Titânio Branco', hex: '#F2F2F0' },
  { name: 'Titânio Azul', hex: '#4B5768' },
  { name: 'Ultramarino', hex: '#7A90E2' },
  { name: 'Verde-acinzentado', hex: '#88B4AD' },
  { name: 'Rosa', hex: '#F1B6D4' },
  { name: 'Roxo-profundo', hex: '#594F63' },
  { name: 'Meia-noite', hex: '#2E3642' },
  { name: 'Estelar', hex: '#E5DCCD' },
  { name: 'Preto', hex: '#25262A' },
  { name: 'Branco', hex: '#F5F5F7' },
  { name: 'Azul', hex: '#A7C1D9' },
  { name: 'Verde', hex: '#C7D6C5' },
];

const DEFAULT_SETTINGS = {
  storeName: 'iPhone',
  storeSubtitle: 'Catálogo Oficial',
  whatsapp: '5511999999999',
  rates: {
    '6x': 4.5,
    '12x': 9.5,
    '18x': 14.5,
  },
  adminPin: '',
};

const DEFAULT_PRODUCTS = [
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    category: 'iPhone 16',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: true,
    description:
      'Tela Super Retina XDR de 6,9", design em titânio, chip A18 Pro, câmera Fusion 48MP com zoom 5x e 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Deserto', hex: '#D4BE9F' },
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Titânio Branco', hex: '#F2F2F0' },
    ],
    storages: [
      { size: '256GB', price: 7990 },
      { size: '512GB', price: 9390 },
      { size: '1TB', price: 10690 },
    ],
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    category: 'iPhone 16',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description:
      'Design em titânio de 6,3", chip A18 Pro, Controle da Câmera, 4K Dolby Vision a 120 qps e 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Deserto', hex: '#D4BE9F' },
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Titânio Branco', hex: '#F2F2F0' },
    ],
    storages: [
      { size: '128GB', price: 6590 },
      { size: '256GB', price: 7290 },
      { size: '512GB', price: 8590 },
      { size: '1TB', price: 9890 },
    ],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    category: 'iPhone 16',
    condition: 'Lacrado',
    availability: 'Por encomenda',
    featured: false,
    description:
      'Chip A18, Botão de Ação, Controle da Câmera, USB-C e câmera Fusion 48MP. Lacrado com 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Preto', hex: '#25262A' },
      { name: 'Branco', hex: '#F5F5F7' },
      { name: 'Ultramarino', hex: '#7A90E2' },
      { name: 'Verde-acinzentado', hex: '#88B4AD' },
      { name: 'Rosa', hex: '#F1B6D4' },
    ],
    storages: [
      { size: '128GB', price: 0 },
      { size: '256GB', price: 0 },
      { size: '512GB', price: 0 },
    ],
  },
  {
    id: 'iphone-15-pro-max-semi',
    name: 'iPhone 15 Pro Max',
    category: 'iPhone 15',
    condition: 'Seminovo',
    battery: 95,
    availability: 'Pronta entrega',
    featured: false,
    description:
      'Estrutura em titânio aeroespacial, chip A17 Pro, zoom óptico 5x. Impecável, revisado em 30 pontos com 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Titânio Azul', hex: '#4B5768' },
    ],
    storages: [
      { size: '256GB', price: 5890 },
      { size: '512GB', price: 6590 },
    ],
  },
  {
    id: 'iphone-15-pro-semi',
    name: 'iPhone 15 Pro',
    category: 'iPhone 15',
    condition: 'Seminovo',
    battery: 94,
    availability: 'Pronta entrega',
    featured: false,
    description:
      'Sem marcas de uso, 100% original. Acompanha cabo USB-C e 90 dias de garantia da loja.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Branco', hex: '#F2F2F0' },
    ],
    storages: [
      { size: '128GB', price: 4990 },
      { size: '256GB', price: 5490 },
    ],
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    category: 'iPhone 15',
    condition: 'Lacrado',
    availability: 'Por encomenda',
    featured: false,
    description:
      'Dynamic Island, câmera grande-angular de 48MP, entrada USB-C e acabamento em vidro colorido por infusão.',
    imageUrl: '',
    colors: [
      { name: 'Preto', hex: '#25262A' },
      { name: 'Azul', hex: '#A7C1D9' },
      { name: 'Rosa', hex: '#F1B6D4' },
      { name: 'Verde', hex: '#C7D6C5' },
    ],
    storages: [
      { size: '128GB', price: 0 },
      { size: '256GB', price: 0 },
    ],
  },
  {
    id: 'iphone-14-pro-semi',
    name: 'iPhone 14 Pro',
    category: 'iPhone 14',
    condition: 'Seminovo',
    battery: 92,
    availability: 'Pronta entrega',
    featured: false,
    description:
      'Dynamic Island, tela ProMotion 120Hz e sistema de câmera Pro de 48MP. Aparelho impecável com 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Roxo-profundo', hex: '#594F63' },
      { name: 'Branco', hex: '#F5F5F7' },
    ],
    storages: [
      { size: '128GB', price: 3790 },
      { size: '256GB', price: 4190 },
    ],
  },
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    category: 'iPhone 13',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description:
      'Melhor custo-benefício Apple. Chip A15 Bionic, modo Cinema, tela OLED Super Retina XDR e 1 ano de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Meia-noite', hex: '#2E3642' },
      { name: 'Estelar', hex: '#E5DCCD' },
      { name: 'Rosa', hex: '#F1B6D4' },
      { name: 'Verde', hex: '#C7D6C5' },
    ],
    storages: [
      { size: '128GB', price: 2990 },
      { size: '256GB', price: 3490 },
    ],
  },
];

// ==================== UTILITÁRIOS COMPARTILHADOS ====================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBRL(v) {
  return Number(v || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatBRLDecimal(v) {
  return Number(v || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function getPaymentOptions(settings) {
  const rates = (settings && settings.rates) || DEFAULT_SETTINGS.rates;
  return [
    { id: 'pix', label: 'PIX', installments: 1, rate: 0 },
    { id: '6x', label: '6x', installments: 6, rate: (Number(rates['6x']) || 0) / 100 },
    { id: '12x', label: '12x', installments: 12, rate: (Number(rates['12x']) || 0) / 100 },
    { id: '18x', label: '18x', installments: 18, rate: (Number(rates['18x']) || 0) / 100 },
  ];
}

function normalizeProductCategory(category, name = '') {
  const val = String(category || '').trim();
  if (PRODUCT_CATEGORIES.includes(val)) return val;
  const combined = `${val} ${name}`.toLowerCase();
  if (combined.includes('16')) return 'iPhone 16';
  if (combined.includes('15')) return 'iPhone 15';
  if (combined.includes('14')) return 'iPhone 14';
  if (combined.includes('13')) return 'iPhone 13';
  return 'iPhone 16';
}

function normalizeProductAvailability(availability) {
  const val = String(availability || '').trim().toLowerCase();
  if (val.includes('encomenda')) return 'Por encomenda';
  return 'Pronta entrega';
}

function isProductOnOrder(product) {
  return Boolean(product && String(product.availability || '').toLowerCase().includes('encomenda'));
}

function getProductImages(product) {
  if (!product) return [];
  if (Array.isArray(product.images)) {
    const valid = product.images.map((u) => String(u || '').trim()).filter(Boolean);
    if (valid.length > 0) return valid;
  }
  if (product.imageUrl && String(product.imageUrl).trim() !== '') {
    return [String(product.imageUrl).trim()];
  }
  return [];
}

// ==================== PERSISTÊNCIA LOCALSTORAGE ====================
function loadStoredProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.map((p) => {
          const images = getProductImages(p);
          return {
            ...p,
            category: normalizeProductCategory(p.category, p.name),
            availability: normalizeProductAvailability(p.availability),
            images,
            imageUrl: images[0] || '',
          };
        });
      }
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

function saveStoredProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    return true;
  } catch (e) {
    return false;
  }
}

function loadStoredSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (saved) {
      const parsed = JSON.parse(saved);
      const rawName = String(parsed.storeName || '').trim();
      const storeName = !rawName || /^lziphones$/i.test(rawName) ? DEFAULT_SETTINGS.storeName : rawName;
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        storeName,
        rates: {
          ...DEFAULT_SETTINGS.rates,
          ...(parsed.rates || {}),
        },
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
}

function saveStoredSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    return true;
  } catch (e) {
    return false;
  }
}

// ==================== RENDERIZAÇÃO VISUAL (IMAGEM OU SVG) ====================
function renderProductVisual(product, colorHex, imageIndex = 0) {
  const images = getProductImages(product);
  if (images.length > 0) {
    const safeIdx = ((Number(imageIndex) || 0) % images.length + images.length) % images.length;
    return `<img src="${escapeHtml(images[safeIdx])}" alt="${escapeHtml(product.name)}" class="product-img-photo" onerror="this.style.display='none'" />`;
  }

  const cat = product.category || '';
  const nameLower = (product.name || '').toLowerCase();
  const safeHex = escapeHtml(colorHex || '#B9B5AE');

  const isPro = nameLower.includes('pro');
  const is16Standard = !isPro && (cat === 'iPhone 16' || nameLower.includes('16'));
  const isMaxOrPlus = nameLower.includes('max') || nameLower.includes('plus');
  const width = isMaxOrPlus ? 104 : 98;
  const xStart = (140 - width) / 2;

  let cameraMarkup = '';
  if (isPro) {
    cameraMarkup = `
      <rect x="${xStart + 8}" y="19" width="46" height="48" rx="13" fill="#000" fill-opacity="0.18" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/>
      <circle cx="${xStart + 21}" cy="32" r="8.8" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 21}" cy="32" r="4" fill="#090D16"/>
      <circle cx="${xStart + 22.5}" cy="30.5" r="1.3" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 21}" cy="54" r="8.8" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 21}" cy="54" r="4" fill="#090D16"/>
      <circle cx="${xStart + 22.5}" cy="52.5" r="1.3" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 41}" cy="43" r="8.8" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 41}" cy="43" r="4" fill="#090D16"/>
      <circle cx="${xStart + 42.5}" cy="41.5" r="1.3" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 41}" cy="27.5" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.2" stroke-width="0.8"/>
      <circle cx="${xStart + 41}" cy="58.5" r="3.2" fill="#18181B"/>
    `;
  } else if (is16Standard) {
    cameraMarkup = `
      <rect x="${xStart + 10}" y="20" width="24" height="48" rx="12" fill="#000" fill-opacity="0.18" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/>
      <circle cx="${xStart + 22}" cy="33" r="8.5" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 22}" cy="33" r="3.8" fill="#090D16"/>
      <circle cx="${xStart + 23.5}" cy="31.5" r="1.2" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 22}" cy="55" r="8.5" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 22}" cy="55" r="3.8" fill="#090D16"/>
      <circle cx="${xStart + 23.5}" cy="53.5" r="1.2" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 42}" cy="44" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.2" stroke-width="0.8"/>
    `;
  } else {
    cameraMarkup = `
      <rect x="${xStart + 9}" y="19" width="44" height="44" rx="12" fill="#000" fill-opacity="0.16" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/>
      <circle cx="${xStart + 21}" cy="31" r="8.2" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 21}" cy="31" r="3.6" fill="#090D16"/>
      <circle cx="${xStart + 22.5}" cy="29.5" r="1.2" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 41}" cy="51" r="8.2" fill="#121215" stroke="#71717A" stroke-width="1.6"/>
      <circle cx="${xStart + 41}" cy="51" r="3.6" fill="#090D16"/>
      <circle cx="${xStart + 42.5}" cy="49.5" r="1.2" fill="#93C5FD" fill-opacity="0.75"/>
      <circle cx="${xStart + 41}" cy="31" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.2" stroke-width="0.8"/>
      <circle cx="${xStart + 21}" cy="51" r="2.2" fill="#18181B" fill-opacity="0.6"/>
    `;
  }

  return `
    <svg viewBox="0 0 140 220" class="product-svg" fill="none" aria-hidden="true">
      <rect x="${xStart}" y="10" width="${width}" height="200" rx="22" fill="${safeHex}" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="1.8"/>
      <rect x="${xStart + 3}" y="13" width="${width - 6}" height="194" rx="19" stroke="#000000" stroke-opacity="0.18" stroke-width="1.2"/>
      ${cameraMarkup}
      <circle cx="70" cy="114" r="9" fill="#000" fill-opacity="0.1"/>
    </svg>
  `;
}
