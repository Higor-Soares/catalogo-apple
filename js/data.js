/* ==========================================================================
   iPrime — Dados compartilhados, persistência e utilitários (Vitrine + Admin)
   ========================================================================== */

const STORAGE_KEY_PRODUCTS = 'iprime_iphone_catalog_products_v1';
const STORAGE_KEY_SETTINGS = 'iprime_iphone_catalog_settings_v1';
const STORAGE_KEY_SEEDED_MAC_WATCH = 'iprime_seeded_mac_watch_v1';

const HEADER_NAV_ITEMS = [
  { id: 'iPhone', label: 'iPhone' },
  { id: 'MacBook', label: 'MacBook' },
  { id: 'Apple Watch', label: 'Apple Watch' },
];

const CATEGORIES = [
  { id: 'Todos', label: 'Todos', icon: 'all' },
  { id: 'iPhone', label: 'iPhone', icon: 'iphone' },
  { id: 'MacBook', label: 'MacBook', icon: 'macbook' },
  { id: 'Apple Watch', label: 'Apple Watch', icon: 'watch' },
  { id: 'Acessórios', label: 'Acessórios', icon: 'accessories' },
];

const PRODUCT_CATEGORIES = ['iPhone', 'MacBook', 'Apple Watch', 'Acessórios'];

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
  { name: 'Cinza-espacial', hex: '#6E7075' },
  { name: 'Preto-espacial', hex: '#2B2C2F' },
  { name: 'Prateado', hex: '#E3E4E6' },
  { name: 'Ouro Rosa', hex: '#D9B6A8' },
  { name: 'Preto', hex: '#25262A' },
  { name: 'Branco', hex: '#F5F5F7' },
  { name: 'Azul', hex: '#A7C1D9' },
  { name: 'Verde', hex: '#C7D6C5' },
];

const DEFAULT_SETTINGS = {
  storeName: 'iPrime',
  storeSubtitle: 'iPhone Catalog',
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
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: true,
    description: 'Tela Super Retina XDR de 6,9", design em titânio, chip A18 Pro, câmera Fusion 48MP com zoom 5x e 1 ano de garantia Apple.',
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
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Design em titânio de 6,3", chip A18 Pro, Controle da Câmera, 4K Dolby Vision a 120 qps e 1 ano de garantia Apple.',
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
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Chip A18, Botão de Ação, Controle da Câmera, USB-C e câmera Fusion 48MP. Lacrado com 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Ultramarino', hex: '#7A90E2' },
      { name: 'Verde-acinzentado', hex: '#88B4AD' },
      { name: 'Rosa', hex: '#F1B6D4' },
      { name: 'Preto', hex: '#25262A' },
      { name: 'Branco', hex: '#F5F5F7' },
    ],
    storages: [
      { size: '128GB', price: 4890 },
      { size: '256GB', price: 5590 },
      { size: '512GB', price: 6490 },
    ],
  },
  {
    id: 'iphone-16-plus',
    name: 'iPhone 16 Plus',
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Sob encomenda',
    featured: false,
    description: 'Tela ampla de 6,7", superbateria para o dia inteiro, chip A18 e Controle da Câmera. Garantia oficial de 1 ano.',
    imageUrl: '',
    colors: [
      { name: 'Ultramarino', hex: '#7A90E2' },
      { name: 'Verde-acinzentado', hex: '#88B4AD' },
      { name: 'Rosa', hex: '#F1B6D4' },
      { name: 'Preto', hex: '#25262A' },
    ],
    storages: [
      { size: '128GB', price: 5590 },
      { size: '256GB', price: 6290 },
    ],
  },
  {
    id: 'iphone-15-pro-max-semi',
    name: 'iPhone 15 Pro Max',
    category: 'iPhone',
    condition: 'Seminovo',
    battery: 95,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Estrutura em titânio aeroespacial, chip A17 Pro, zoom óptico 5x. Impecável, revisado em 30 pontos com 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Azul', hex: '#4B5768' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
    ],
    storages: [
      { size: '256GB', price: 5890 },
      { size: '512GB', price: 6590 },
    ],
  },
  {
    id: 'iphone-15-pro-semi',
    name: 'iPhone 15 Pro',
    category: 'iPhone',
    condition: 'Seminovo',
    battery: 94,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Sem marcas de uso, 100% original. Acompanha cabo USB-C e 90 dias de garantia da loja.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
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
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Dynamic Island, câmera grande-angular de 48MP, entrada USB-C e acabamento em vidro colorido por infusão.',
    imageUrl: '',
    colors: [
      { name: 'Preto', hex: '#25262A' },
      { name: 'Azul', hex: '#A7C1D9' },
      { name: 'Rosa', hex: '#F1B6D4' },
      { name: 'Verde', hex: '#C7D6C5' },
    ],
    storages: [
      { size: '128GB', price: 4190 },
      { size: '256GB', price: 4790 },
    ],
  },
  {
    id: 'iphone-14-pro-semi',
    name: 'iPhone 14 Pro',
    category: 'iPhone',
    condition: 'Seminovo',
    battery: 92,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Dynamic Island, tela ProMotion 120Hz e sistema de câmera Pro de 48MP. Aparelho impecável com 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Roxo-profundo', hex: '#594F63' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
      { name: 'Branco', hex: '#F5F5F7' },
    ],
    storages: [
      { size: '128GB', price: 3790 },
      { size: '256GB', price: 4190 },
    ],
  },
  {
    id: 'iphone-14-semi',
    name: 'iPhone 14',
    category: 'iPhone',
    condition: 'Seminovo',
    battery: 91,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Aparelho impecável, tudo original de fábrica. Acompanha cabo Lightning e garantia de 90 dias.',
    imageUrl: '',
    colors: [
      { name: 'Meia-noite', hex: '#2E3642' },
      { name: 'Estelar', hex: '#E5DCCD' },
      { name: 'Azul', hex: '#A7C1D9' },
    ],
    storages: [
      { size: '128GB', price: 2890 },
      { size: '256GB', price: 3290 },
    ],
  },
  {
    id: 'iphone-13',
    name: 'iPhone 13',
    category: 'iPhone',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Melhor custo-benefício Apple. Chip A15 Bionic, modo Cinema, tela OLED Super Retina XDR e 1 ano de garantia.',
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
  {
    id: 'macbook-air-m3-13',
    name: 'MacBook Air M3 13"',
    category: 'MacBook',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Chip Apple M3, tela Liquid Retina de 13,6", até 18 horas de bateria, design ultrafino em alumínio e 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Meia-noite', hex: '#2E3642' },
      { name: 'Estelar', hex: '#E5DCCD' },
      { name: 'Cinza-espacial', hex: '#6E7075' },
      { name: 'Prateado', hex: '#E3E4E6' },
    ],
    storages: [
      { size: '256GB', price: 7490 },
      { size: '512GB', price: 8990 },
    ],
  },
  {
    id: 'macbook-pro-m3-14',
    name: 'MacBook Pro M3 14"',
    category: 'MacBook',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Tela Liquid Retina XDR de 14,2" ProMotion 120Hz, chip M3 Pro, 18GB de memória unificada e recarga MagSafe 3. 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Preto-espacial', hex: '#2B2C2F' },
      { name: 'Prateado', hex: '#E3E4E6' },
    ],
    storages: [
      { size: '512GB', price: 13490 },
      { size: '1TB', price: 15290 },
    ],
  },
  {
    id: 'macbook-air-m2-13-semi',
    name: 'MacBook Air M2 13"',
    category: 'MacBook',
    condition: 'Seminovo',
    battery: 96,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Chip Apple M2, 8GB RAM, tela Liquid Retina de 13,6" e câmera FaceTime HD 1080p. Impecável, revisado com 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Meia-noite', hex: '#2E3642' },
      { name: 'Estelar', hex: '#E5DCCD' },
      { name: 'Cinza-espacial', hex: '#6E7075' },
    ],
    storages: [
      { size: '256GB', price: 5490 },
      { size: '512GB', price: 6390 },
    ],
  },
  {
    id: 'apple-watch-series-10',
    name: 'Apple Watch Series 10',
    category: 'Apple Watch',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Caixa mais fina de todos os tempos com tela OLED grande-angular, chip S10, sensores avançados de saúde e 1 ano de garantia Apple.',
    imageUrl: '',
    colors: [
      { name: 'Preto', hex: '#1F2024' },
      { name: 'Ouro Rosa', hex: '#D9B6A8' },
      { name: 'Prateado', hex: '#E3E4E6' },
    ],
    storages: [
      { size: '42mm GPS', price: 3290 },
      { size: '46mm GPS', price: 3590 },
    ],
  },
  {
    id: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    category: 'Apple Watch',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Caixa de 49mm em titânio aeroespacial, tela de 3.000 nits, GPS de dupla frequência, bateria de até 36 horas e garantia Apple de 1 ano.',
    imageUrl: '',
    colors: [
      { name: 'Titânio Natural', hex: '#B9B5AE' },
      { name: 'Titânio Preto', hex: '#3A3A3D' },
    ],
    storages: [{ size: '49mm GPS + Cellular', price: 6290 }],
  },
  {
    id: 'apple-watch-se-2-semi',
    name: 'Apple Watch SE (2ª geração)',
    category: 'Apple Watch',
    condition: 'Seminovo',
    battery: 95,
    availability: 'Pronta entrega',
    featured: false,
    description: 'Essencial para treinos, notificações e saúde com chip S8 SiP e Detecção de Acidente. Impecável, acompanha carregador e 90 dias de garantia.',
    imageUrl: '',
    colors: [
      { name: 'Meia-noite', hex: '#2E3642' },
      { name: 'Estelar', hex: '#E5DCCD' },
      { name: 'Prateado', hex: '#E3E4E6' },
    ],
    storages: [
      { size: '40mm GPS', price: 1490 },
      { size: '44mm GPS', price: 1690 },
    ],
  },
  {
    id: 'carregador-magsafe',
    name: 'Carregador MagSafe Apple',
    category: 'Acessórios',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Recarga sem fio mais rápida de até 25W com alinhamento magnético perfeito para iPhone 12 ao iPhone 16.',
    imageUrl: '',
    colors: [{ name: 'Branco', hex: '#F5F5F7' }],
    storages: [
      { size: '1 metro', price: 390 },
      { size: '2 metros', price: 490 },
    ],
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2 (USB-C)',
    category: 'Acessórios',
    condition: 'Lacrado',
    availability: 'Pronta entrega',
    featured: false,
    description: 'Cancelamento Ativo de Ruído 2x melhor, Áudio Espacial Personalizado e estojo de recarga MagSafe USB-C.',
    imageUrl: '',
    colors: [{ name: 'Branco', hex: '#F5F5F7' }],
    storages: [{ size: 'MagSafe USB-C', price: 1550 }],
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

// ==================== PERSISTÊNCIA LOCALSTORAGE ====================
function normalizeProductCategory(category) {
  const val = String(category || '').trim();
  if (!val || /^iphone\b/i.test(val)) return 'iPhone';
  if (/macbook/i.test(val)) return 'MacBook';
  if (/watch/i.test(val)) return 'Apple Watch';
  return val;
}

function loadStoredProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const normalized = parsed.map((p) => ({
          ...p,
          category: normalizeProductCategory(p.category),
        }));

        if (!localStorage.getItem(STORAGE_KEY_SEEDED_MAC_WATCH)) {
          const existingIds = new Set(normalized.map((p) => p.id));
          const hasMacOrWatch = normalized.some(
            (p) => p.category === 'MacBook' || p.category === 'Apple Watch'
          );
          if (!hasMacOrWatch) {
            const newDefaults = DEFAULT_PRODUCTS.filter(
              (p) => (p.category === 'MacBook' || p.category === 'Apple Watch') && !existingIds.has(p.id)
            );
            normalized.push(...JSON.parse(JSON.stringify(newDefaults)));
            saveStoredProducts(normalized);
          }
          localStorage.setItem(STORAGE_KEY_SEEDED_MAC_WATCH, '1');
        }

        return normalized;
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
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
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
function renderProductVisual(product, colorHex) {
  if (product.imageUrl && product.imageUrl.trim() !== '') {
    return `<img src="${escapeHtml(product.imageUrl)}" alt="${escapeHtml(product.name)}" class="product-img-photo" onerror="this.style.display='none'" />`;
  }

  const cat = product.category || '';
  const nameLower = (product.name || '').toLowerCase();
  const safeHex = escapeHtml(colorHex || '#B9B5AE');

  if (cat === 'MacBook' || nameLower.includes('macbook')) {
    return `
      <svg viewBox="0 0 220 160" class="product-svg" fill="none" aria-hidden="true">
        <rect x="34" y="24" width="152" height="96" rx="10" fill="#1D1D1F" stroke="${safeHex}" stroke-width="3"/>
        <rect x="42" y="32" width="136" height="80" rx="4" fill="#2C2C2E"/>
        <circle cx="110" cy="28" r="1.6" fill="#52525B"/>
        <path d="M16 122H204L196 134C194.5 136 192.2 137 189.8 137H30.2C27.8 137 25.5 136 24 134L16 122Z" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.16" stroke-width="2"/>
        <rect x="94" y="122" width="32" height="4" rx="2" fill="#1D1D1F" fill-opacity="0.18"/>
      </svg>
    `;
  }

  if (cat === 'Apple Watch' || nameLower.includes('watch')) {
    return `
      <svg viewBox="0 0 160 210" class="product-svg" fill="none" aria-hidden="true">
        <rect x="56" y="12" width="48" height="42" rx="10" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.14" stroke-width="2"/>
        <rect x="56" y="156" width="48" height="42" rx="10" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.14" stroke-width="2"/>
        <rect x="36" y="48" width="88" height="114" rx="24" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.2" stroke-width="2.5"/>
        <rect x="44" y="56" width="72" height="98" rx="18" fill="#1D1D1F"/>
        <rect x="124" y="76" width="7" height="22" rx="3.5" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.2" stroke-width="1.5"/>
        <rect x="124" y="108" width="5" height="26" rx="2.5" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.2" stroke-width="1.5"/>
        <circle cx="80" cy="105" r="22" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>
        <path d="M80 92V105L89 111" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  if (cat === 'Acessórios') {
    if (nameLower.includes('magsafe') || nameLower.includes('carregador')) {
      return `
        <svg viewBox="0 0 180 180" class="product-svg" fill="none" aria-hidden="true">
          <path d="M90 130V168" stroke="#D1D1D6" stroke-width="6" stroke-linecap="round"/>
          <circle cx="90" cy="78" r="52" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.14" stroke-width="2.5"/>
          <circle cx="90" cy="78" r="45" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.5"/>
          <circle cx="90" cy="78" r="30" stroke="#1D1D1F" stroke-opacity="0.1" stroke-width="3"/>
          <rect x="87" y="102" width="6" height="14" rx="3" fill="#1D1D1F" fill-opacity="0.12"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 180 160" class="product-svg" fill="none" aria-hidden="true">
        <rect x="34" y="28" width="112" height="100" rx="28" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.14" stroke-width="2"/>
        <rect x="37" y="31" width="106" height="94" rx="25" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="1.5"/>
        <line x1="35" y1="62" x2="145" y2="62" stroke="#1D1D1F" stroke-opacity="0.1" stroke-width="1.5"/>
        <rect x="78" y="59" width="24" height="5" rx="2.5" fill="#1D1D1F" fill-opacity="0.12"/>
        <circle cx="90" cy="78" r="2.8" fill="#22C55E"/>
      </svg>
    `;
  }

  const isPro = nameLower.includes('pro');
  const is16Standard = !isPro && (cat === 'iPhone 16' || nameLower.includes('16'));
  const isMaxOrPlus = nameLower.includes('max') || nameLower.includes('plus');
  const width = isMaxOrPlus ? 104 : 98;
  const xStart = (140 - width) / 2;

  let cameraMarkup = '';
  if (isPro) {
    cameraMarkup = `
      <rect x="${xStart + 8}" y="19" width="46" height="48" rx="13" fill="#000" fill-opacity="0.09" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1"/>
      <circle cx="${xStart + 21}" cy="32" r="8.8" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 21}" cy="32" r="4" fill="#0F172A"/>
      <circle cx="${xStart + 22.5}" cy="30.5" r="1.3" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 21}" cy="54" r="8.8" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 21}" cy="54" r="4" fill="#0F172A"/>
      <circle cx="${xStart + 22.5}" cy="52.5" r="1.3" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 41}" cy="43" r="8.8" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 41}" cy="43" r="4" fill="#0F172A"/>
      <circle cx="${xStart + 42.5}" cy="41.5" r="1.3" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 41}" cy="27.5" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.15" stroke-width="0.8"/>
      <circle cx="${xStart + 41}" cy="58.5" r="3.2" fill="#1F2937"/>
    `;
  } else if (is16Standard) {
    cameraMarkup = `
      <rect x="${xStart + 10}" y="20" width="24" height="48" rx="12" fill="#000" fill-opacity="0.1" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/>
      <circle cx="${xStart + 22}" cy="33" r="8.5" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 22}" cy="33" r="3.8" fill="#0F172A"/>
      <circle cx="${xStart + 23.5}" cy="31.5" r="1.2" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 22}" cy="55" r="8.5" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 22}" cy="55" r="3.8" fill="#0F172A"/>
      <circle cx="${xStart + 23.5}" cy="53.5" r="1.2" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 42}" cy="44" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.15" stroke-width="0.8"/>
    `;
  } else {
    cameraMarkup = `
      <rect x="${xStart + 9}" y="19" width="44" height="44" rx="12" fill="#000" fill-opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1"/>
      <circle cx="${xStart + 21}" cy="31" r="8.2" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 21}" cy="31" r="3.6" fill="#0F172A"/>
      <circle cx="${xStart + 22.5}" cy="29.5" r="1.2" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 41}" cy="51" r="8.2" fill="#18181B" stroke="#52525B" stroke-width="1.8"/>
      <circle cx="${xStart + 41}" cy="51" r="3.6" fill="#0F172A"/>
      <circle cx="${xStart + 42.5}" cy="49.5" r="1.2" fill="#60A5FA" fill-opacity="0.7"/>
      <circle cx="${xStart + 41}" cy="31" r="3.2" fill="#FFF8DC" stroke="#000" stroke-opacity="0.15" stroke-width="0.8"/>
      <circle cx="${xStart + 21}" cy="51" r="2.2" fill="#1F2937" fill-opacity="0.5"/>
    `;
  }

  return `
    <svg viewBox="0 0 140 220" class="product-svg" fill="none" aria-hidden="true">
      <rect x="${xStart}" y="10" width="${width}" height="200" rx="22" fill="${safeHex}" stroke="#1D1D1F" stroke-opacity="0.16" stroke-width="2"/>
      <rect x="${xStart + 3}" y="13" width="${width - 6}" height="194" rx="19" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.5"/>
      ${cameraMarkup}
      <circle cx="70" cy="114" r="9" fill="#000" fill-opacity="0.08"/>
    </svg>
  `;
}
