export type ProductCategory =
  | 'All Devices'
  | 'Water Saving'
  | 'Smart Lighting'
  | 'Pump Control'
  | 'Solar Power';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'All Devices'>;
  shortTagline: string;
  bengaliHighlight?: string;
  description: string;
  priceBdt: number;
  stockStatus: 'In stock' | 'Low stock';
  imageUrl?: string;
  imageAlt: string;
  variantLabel: string;
  isBundle?: boolean;
  warranty: string;
  specs: ProductSpec[];
  highlights: string[];
  estimatedMonthlySavingBdt: number;
  monthlyWaterSavedLiters: number;
  monthlyEnergySavedKwh: number;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_amanah_home_1798018391209.jpg';

export const BUSINESS_INFO = {
  name: 'Amanah Device',
  tagline: 'The device of the Responsible',
  bengaliMotto: 'বিশ্বাস ও দায়িত্বশীল প্রযুক্তির মাধ্যমে সহজ ও স্বস্তিদায়ক হোক আমাদের দৈনন্দিন জীবন।',
  englishMotto: 'May our daily lives become easy and comfortable through trustworthy and responsible technology.',
  category: 'Home goods shop',
  followers: 111,
  following: 12,
  freeDeliveryThresholdBdt: 2000,
  standardDeliveryFeeBdt: 80,
};

export const CATEGORIES: ProductCategory[] = [
  'All Devices',
  'Water Saving',
  'Smart Lighting',
  'Pump Control',
  'Solar Power',
];

export const PRODUCTS: Product[] = [
  {
    id: 'autosense-pir-bulb',
    sku: 'AD-LT-12W',
    name: 'AutoSense PIR LED Bulb',
    category: 'Smart Lighting',
    shortTagline: 'Motion-activated 12W LED lamp for corridors, stairs, and entryways.',
    bengaliHighlight: 'মানুষ দেখলে বাতি জ্বলে উঠবে।',
    description:
      'Automatically illuminates when human movement enters its 120° infrared detection zone and powers down 30 seconds after you leave—eliminating forgotten lights across stairwells, washrooms, and balconies.',
    priceBdt: 450,
    stockStatus: 'In stock',
    imageUrl: '/src/assets/images/product_motion_bulb_1798018391804.jpg',
    imageAlt: 'AutoSense PIR motion-sensor LED light bulb next to a ceramic pendant socket on natural stone',
    variantLabel: '12W · B22 / E27 Base',
    warranty: '12-month replacement warranty',
    specs: [
      { label: 'Power Rating', value: '12 W (AC 180–240 V)' },
      { label: 'Detection Range', value: '5 – 8 m · 120° cone' },
      { label: 'Auto-Off Delay', value: '30 s after exit' },
      { label: 'Color Temperature', value: '6000 K Daylight / 3000 K Warm' },
      { label: 'Socket Options', value: 'E27 Screw or B22 Pin' },
    ],
    highlights: [
      'Built-in ambient lux sensor prevents daytime false triggers.',
      'Direct fit into existing ceiling or wall holders with zero rewiring.',
      'Reduces hallway and washroom lighting electricity by up to 70%.',
    ],
    estimatedMonthlySavingBdt: 110,
    monthlyWaterSavedLiters: 0,
    monthlyEnergySavedKwh: 12,
  },
  {
    id: 'hydroguard-pump-controller',
    sku: 'AD-PC-20A',
    name: 'HydroGuard Auto Pump Controller',
    category: 'Pump Control',
    shortTagline: 'Automatic overhead tank level controller with dual waterproof probes.',
    description:
      'Prevents rooftop tank overflow and dry-run motor burnout. HydroGuard switches your domestic water pump on automatically when tank level drops and cuts power the instant the reservoir fills.',
    priceBdt: 1250,
    stockStatus: 'In stock',
    imageUrl: '/src/assets/images/product_water_controller_1798018390983.jpg',
    imageAlt: 'HydroGuard amber-yellow automatic water pump level controller box with coiled black sensor cables',
    variantLabel: 'Single Phase · Up to 2 HP',
    warranty: '18-month service warranty',
    specs: [
      { label: 'Relay Capacity', value: '20 A · Supports up to 2 HP' },
      { label: 'Input Voltage', value: 'AC 220 V, 50 Hz' },
      { label: 'Sensor Probes', value: 'Corrosion-resistant stainless tips' },
      { label: 'Manual Override', value: 'Front test & bypass push button' },
      { label: 'Enclosure', value: 'Flame-retardant ABS wall box' },
    ],
    highlights: [
      'Ends rooftop overflow puddles and damp walls permanently.',
      'Low-voltage isolated sensor probes ensure total electrical safety in water.',
      'Clear front LED indicators show power and active pumping status.',
    ],
    estimatedMonthlySavingBdt: 260,
    monthlyWaterSavedLiters: 2800,
    monthlyEnergySavedKwh: 18,
  },
  {
    id: 'ecotap-infrared-faucet',
    sku: 'AD-WS-IR1',
    name: 'EcoTap Infrared Sensor Adapter',
    category: 'Water Saving',
    shortTagline: 'Touchless automatic faucet sensor for kitchens and basins.',
    description:
      'Upgrade any standard tap into a hygienic, hands-free faucet in under three minutes. Dual side and bottom infrared sensors start water flow smoothly the moment hands approach and seal shut when pulled away.',
    priceBdt: 1650,
    stockStatus: 'In stock',
    imageUrl: '/src/assets/images/product_sensor_faucet_1798018392145.jpg',
    imageAlt: 'EcoTap brushed stainless steel touchless infrared faucet adapter running water over hands',
    variantLabel: 'Brushed Steel · USB Rechargeable',
    warranty: '12-month replacement warranty',
    specs: [
      { label: 'Sensing Distance', value: 'Side 0–5 cm · Bottom 0–10 cm' },
      { label: 'Water Pressure', value: '0.05 – 0.8 MPa' },
      { label: 'Battery Life', value: 'Up to 6 months per charge' },
      { label: 'Protection Grade', value: 'IPX6 splash-resistant body' },
      { label: 'Included Adapters', value: '6 universal brass thread rings' },
    ],
    highlights: [
      'Ideal for wudu, dish rinsing, and family kitchens—cuts wasted running water.',
      'Overflow safeguard automatically shuts off after 3 minutes of continuous flow.',
      'Installs tool-free onto most 22 mm / 24 mm threaded household spouts.',
    ],
    estimatedMonthlySavingBdt: 180,
    monthlyWaterSavedLiters: 1900,
    monthlyEnergySavedKwh: 2,
  },
  {
    id: 'sunfold-solar-panel',
    sku: 'AD-SP-20W',
    name: 'SunFold 20W Portable Solar Panel',
    category: 'Solar Power',
    shortTagline: 'Foldable monocrystalline solar charger for power banks and DC lights.',
    description:
      'Harness clean daylight on balconies, rooftops, or during load-shedding outages. High-efficiency monocrystalline cells fold into a slim canvas folio with regulated USB output for phones and rechargeable lamps.',
    priceBdt: 2400,
    stockStatus: 'In stock',
    imageUrl: '/src/assets/images/product_solar_panel_1798018392425.jpg',
    imageAlt: 'SunFold dark blue foldable monocrystalline portable solar charging panel on a light wood table',
    variantLabel: '20W Monocrystalline · USB Output',
    warranty: '12-month performance warranty',
    specs: [
      { label: 'Peak Output', value: '20 W (up to 22% cell efficiency)' },
      { label: 'Output Ports', value: 'USB-A 5 V / 3 A + USB-C' },
      { label: 'Folded Size', value: '280 × 195 × 25 mm' },
      { label: 'Weight', value: '680 g weather-resistant folio' },
      { label: 'Cable Included', value: '1.2 m braided charging cable' },
    ],
    highlights: [
      'Keeps phones, routers, and emergency LED lamps powered cleanly off-grid.',
      'Integrated kickstand hinges angle panels smoothly toward afternoon sun.',
      'Smart charging regulator protects connected batteries against surges.',
    ],
    estimatedMonthlySavingBdt: 145,
    monthlyWaterSavedLiters: 0,
    monthlyEnergySavedKwh: 15,
  },
  {
    id: 'aquaflow-faucet-aerator',
    sku: 'AD-WS-6L',
    name: 'AquaFlow Precision Flow Controller',
    category: 'Water Saving',
    shortTagline: 'Stainless steel aerated nozzle that lowers tap flow without losing feel.',
    description:
      'Engineered to blend micro-bubbles smoothly into a steady 6 L/min stream, AquaFlow delivers strong rinsing pressure while cutting domestic tap consumption by up to half compared to open spouts.',
    priceBdt: 380,
    stockStatus: 'In stock',
    imageUrl: '/src/assets/images/product_flow_aerators_1798018393312.jpg',
    imageAlt: 'AquaFlow stainless steel water-saving flow controller aerator beside black gasket and brass adapter ring',
    variantLabel: '6 L/min · Stainless & Brass',
    warranty: '24-month anti-rust guarantee',
    specs: [
      { label: 'Flow Rate', value: '6.0 L/min constant regulated' },
      { label: 'Body Material', value: '304 brushed stainless steel' },
      { label: 'Thread Fit', value: 'M22 / M24 with brass adapter' },
      { label: 'Seal Ring', value: 'Food-grade silicone gasket' },
      { label: 'Water Saving', value: '45% – 55% vs standard spout' },
    ],
    highlights: [
      'Anti-splash aerated mesh keeps sink countertops dry and clean.',
      'Removable fine screen rinses clear of sediment in seconds.',
      'Fastest low-cost upgrade for every bathroom and kitchen tap in the home.',
    ],
    estimatedMonthlySavingBdt: 95,
    monthlyWaterSavedLiters: 1100,
    monthlyEnergySavedKwh: 1,
  },
  {
    id: 'responsible-home-kit',
    sku: 'AD-BND-01',
    name: 'Responsible Home Starter Pack',
    category: 'Water Saving',
    shortTagline: 'Curated bundle: AutoSense Bulb + two AquaFlow Aerators for immediate savings.',
    description:
      'Our simplest entry point into responsible everyday utilities. Pair one AutoSense 12W PIR LED Bulb for your main corridor with two AquaFlow Precision Aerators for kitchen and washbasin taps.',
    priceBdt: 1090,
    stockStatus: 'In stock',
    imageAlt: 'Schematic illustration of the Amanah Device Responsible Home Starter Pack bundle',
    variantLabel: '3-Piece Home Bundle · Save ৳120',
    isBundle: true,
    warranty: '12-month combined warranty',
    specs: [
      { label: 'Included Lighting', value: '1× AutoSense PIR Bulb (12 W)' },
      { label: 'Included Plumbing', value: '2× AquaFlow Aerator (6 L/min)' },
      { label: 'Installation Time', value: 'Under 10 min, tool-free' },
      { label: 'Bundle Discount', value: '৳120 below individual pricing' },
      { label: 'Best For', value: 'Apartments & family households' },
    ],
    highlights: [
      'Immediate drop in daily corridor lighting and sink water waste.',
      'Zero electrician or plumber visit required for setup.',
      'Comes packaged with printed bilingual installation checklist.',
    ],
    estimatedMonthlySavingBdt: 300,
    monthlyWaterSavedLiters: 2200,
    monthlyEnergySavedKwh: 14,
  },
];

export function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}
