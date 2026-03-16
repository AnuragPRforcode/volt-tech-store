const PRODUCTS = [
  // Laptops
  { id: 1,  name: 'ProBook X1 Ultra',        category: 'laptops',    price: 2499, oldPrice: 2999, rating: 4.8, reviews: 312, emoji: '💻', badge: 'new',  desc: '14" OLED, Intel Core i9, 32GB RAM, 1TB SSD' },
  { id: 2,  name: 'StealthBook Pro 16',       category: 'laptops',    price: 1899, oldPrice: null, rating: 4.7, reviews: 204, emoji: '💻', badge: null,   desc: '16" IPS, AMD Ryzen 9, 16GB RAM, 512GB SSD' },
  { id: 3,  name: 'NanoBook Air',             category: 'laptops',    price: 999,  oldPrice: 1199, rating: 4.5, reviews: 520, emoji: '💻', badge: 'sale', desc: '13" Retina, M2 chip, 8GB RAM, 256GB SSD' },
  { id: 4,  name: 'WorkStation Titan',        category: 'laptops',    price: 3499, oldPrice: null, rating: 4.9, reviews: 88,  emoji: '🖥️', badge: 'hot',  desc: '17" 4K, Intel Xeon, 64GB RAM, 2TB NVMe' },
  // Phones
  { id: 5,  name: 'Apex 15 Pro Max',          category: 'phones',     price: 1199, oldPrice: null, rating: 4.9, reviews: 1840,emoji: '📱', badge: 'new',  desc: '6.7" Super AMOLED, 200MP Camera, 5000mAh' },
  { id: 6,  name: 'Apex 15',                  category: 'phones',     price: 799,  oldPrice: 999,  rating: 4.7, reviews: 903, emoji: '📱', badge: 'sale', desc: '6.1" AMOLED, 108MP Camera, 4500mAh' },
  { id: 7,  name: 'Pixel Ultra Z',            category: 'phones',     price: 899,  oldPrice: null, rating: 4.6, reviews: 444, emoji: '📱', badge: null,   desc: '6.4" pOLED, 50MP Main, 7 years updates' },
  { id: 8,  name: 'Fold Pro X',               category: 'phones',     price: 1799, oldPrice: 1999, rating: 4.5, reviews: 221, emoji: '📱', badge: 'sale', desc: '7.6" Foldable, dual display, S-Pen included' },
  // Audio
  { id: 9,  name: 'SoundWave ANC Pro',        category: 'audio',      price: 349,  oldPrice: 449,  rating: 4.8, reviews: 766, emoji: '🎧', badge: 'sale', desc: 'Over-ear, 40hr battery, Class-leading ANC' },
  { id: 10, name: 'BassCore Studio',          category: 'audio',      price: 249,  oldPrice: null, rating: 4.6, reviews: 312, emoji: '🎧', badge: null,   desc: 'Studio-grade, 32Ω, wide soundstage' },
  { id: 11, name: 'TrueAir Buds Pro',         category: 'audio',      price: 179,  oldPrice: 229,  rating: 4.7, reviews: 1200,emoji: '🎵', badge: 'hot',  desc: 'ANC earbuds, 30hr total, IPX5 waterproof' },
  { id: 12, name: 'SoundBar X900',            category: 'audio',      price: 499,  oldPrice: null, rating: 4.5, reviews: 89,  emoji: '🔊', badge: null,   desc: '3.1ch, Dolby Atmos, 400W total output' },
  // Wearables
  { id: 13, name: 'VoltWatch Ultra S3',       category: 'wearables',  price: 499,  oldPrice: null, rating: 4.8, reviews: 533, emoji: '⌚', badge: 'new',  desc: 'Titanium case, always-on AMOLED, ECG' },
  { id: 14, name: 'FitBand Pro X',            category: 'wearables',  price: 149,  oldPrice: 199,  rating: 4.5, reviews: 870, emoji: '⌚', badge: 'sale', desc: '14-day battery, SpO2, stress tracking' },
  { id: 15, name: 'AirGlasses AR',            category: 'wearables',  price: 699,  oldPrice: null, rating: 4.3, reviews: 122, emoji: '🥽', badge: 'hot',  desc: 'AR overlay, open-ear audio, 6hr use' },
  // Gaming
  { id: 16, name: 'GamePad Elite Pro',        category: 'gaming',     price: 149,  oldPrice: 199,  rating: 4.9, reviews: 1540,emoji: '🎮', badge: 'sale', desc: 'Hall-effect triggers, 40hr, back paddles' },
  { id: 17, name: 'HyperMouse 8K',            category: 'gaming',     price: 79,   oldPrice: null, rating: 4.8, reviews: 2100,emoji: '🖱️', badge: 'hot',  desc: '8000 DPI, 95hr wireless, zero-click' },
  { id: 18, name: 'MechKeys TKL Pro',         category: 'gaming',     price: 189,  oldPrice: 229,  rating: 4.7, reviews: 887, emoji: '⌨️', badge: 'sale', desc: 'Custom switches, per-key RGB, PBT caps' },
  { id: 19, name: 'TacticalHeadset 7.1',      category: 'gaming',     price: 129,  oldPrice: null, rating: 4.6, reviews: 445, emoji: '🎮', badge: null,   desc: '7.1 surround, detachable mic, 50mm drivers' },
  // Cameras
  { id: 20, name: 'SnapPro Alpha II',         category: 'cameras',    price: 1499, oldPrice: 1799, rating: 4.8, reviews: 203, emoji: '📷', badge: 'sale', desc: '61MP full-frame, 4K120fps, 10-stop IBIS' },
  { id: 21, name: 'VlogCam ZX5',             category: 'cameras',    price: 849,  oldPrice: null, rating: 4.7, reviews: 334, emoji: '📷', badge: 'new',  desc: '4K60fps, flip screen, real-time tracking AF' },
  { id: 22, name: 'DroneCam Air 4',           category: 'cameras',    price: 999,  oldPrice: 1299, rating: 4.6, reviews: 178, emoji: '🚁', badge: 'sale', desc: '50MP, 4K HDR, 34min flight, obstacle avoid' },
  // Tablets
  { id: 23, name: 'SlateBook Pro 12',         category: 'tablets',    price: 1099, oldPrice: null, rating: 4.8, reviews: 390, emoji: '📲', badge: 'new',  desc: '12.9" Liquid Retina XDR, M2 chip, 5G' },
  { id: 24, name: 'TabX Ultra',               category: 'tablets',    price: 699,  oldPrice: 899,  rating: 4.6, reviews: 610, emoji: '📲', badge: 'sale', desc: '11" AMOLED 120Hz, Snapdragon 8 Gen 2' },
];

const CATEGORIES = [
  { id: 'laptops',   label: 'Laptops',     emoji: '💻', count: 4  },
  { id: 'phones',    label: 'Phones',      emoji: '📱', count: 4  },
  { id: 'audio',     label: 'Audio',       emoji: '🎧', count: 4  },
  { id: 'wearables', label: 'Wearables',   emoji: '⌚', count: 3  },
  { id: 'gaming',    label: 'Gaming',      emoji: '🎮', count: 4  },
  { id: 'cameras',   label: 'Cameras',     emoji: '📷', count: 3  },
  { id: 'tablets',   label: 'Tablets',     emoji: '📲', count: 2  },
];
