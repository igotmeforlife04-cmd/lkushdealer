import { Product, SiteSettings, StrainType } from './types';

// Images provided in the prompt mapped to usage
export const IMAGES = {
  HERO_BG: "https://fs.hubspotusercontent00.net/hubfs/6063852/CBDBanner-1.jpg",
  HERO_PLANT: "https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-cannabis-plant-isolated-png-image_10006764.png",
  SMOKE_TEXTURE: "https://raw.githubusercontent.com/SochavaAG/example-my-code/master/pens/animation-smoke-fog/smoke.png",
  LEAF_DISPLAY: "https://images.stockcake.com/public/7/e/f/7ef513ec-9afa-49e4-bb57-6463f8c8f622_large/cannabis-leaf-display-stockcake.jpg",
  BUD_CLOSEUP_1: "https://img.freepik.com/premium-photo/medical-marijuana-flower-cannabis-flower-bud-weed-strain_1048944-28667331.jpg",
  BUD_CLOSEUP_2: "https://media.istockphoto.com/id/1313663860/photo/indoor-planting-of-marijuana-of-the-amnesia-haze-type.jpg?s=612x612&w=0&k=20&c=TmmRao_f2V_YtI5bU8nGpmfllMxNTEEDMiV4mqB1Jpc=",
  AI_CULTIVATION: "https://img.freepik.com/free-photo/cultivation-cannabis-natural-environment-created-with-help-generative-ai-technology_185193-161950.jpg?semt=ais_hybrid&w=740&q=80",
  TEXTURE_BG: "https://media.istockphoto.com/id/1147128047/photo/marijuana-cannabis-leaf-background.jpg?s=612x612&w=0&k=20&c=woKbMR-Hxj72CJ2pHOdfmpaGM8sDKr9QE1phw4ugJEA=",
  
  // Category Icons (kept for fallback or other uses)
  CAT_CANNABIS: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon01.png",
  CAT_CONCENTRATES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon02.png",
  CAT_EDIBLES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon03.png",
  CAT_VAPES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon06.png",
  CAT_CBD: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon05.png",
  CAT_ACCESSORIES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon04.png"
};

export const CATEGORY_IMAGES: Record<string, string> = {
  'Cannabis': "https://highgradeonly.com/wp-content/uploads/2022/03/gkm_feature_1x1-1024x1024.jpg",
  'Craft Cannabis Flowers': "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Punch-funk-craft-strain-500x500.jpg",
  'Shake n Trim': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg",
  'Concentrates': "https://greensativa.com/wp-content/uploads/2024/03/close-up-image-of-cannabis-concentrates.jpg",
  'Edibles': "https://highroadedibles.imgix.net/Consumer/Cannabis-Products/HighRoadEdibles_09.202417691.jpg?auto=format&fit=clip&q=80&w=736",
  'Vapes': "https://cheechandchong.com/cdn/shop/articles/cheech-and-chong-vapes_ce0f0ba5-2bd2-4dfb-b94b-734322af824b.webp?v=1746117933&width=1100",
  'CBD': "https://chillbud.qodeinteractive.com/wp-content/uploads/2022/05/shop-img1.jpg",
  'Accessories': "https://www.gearpatrol.com/wp-content/uploads/sites/2/2023/04/Best-Rolling-Papers-Refresh-rolling-paper-packs-gold-joint-Lead-jpg.webp?w=1200&h=1080&crop=1",
  'Bulk': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg"
};

export const INITIAL_SETTINGS: SiteSettings = {
  primaryColor: '#059669', // Emerald 600
  announcementText: 'FREE SHIPPING ON ORDERS OVER $99 | BULK PRICING AVAILABLE',
  heroHeadline: 'Premium Cannabis Delivered Across Canada',
  contactEmail: 'contact@localkushdealer.ca',
  contactPhone: '+1 (800) 420-5555'
};

// Raw Bulk Inventory - Cleaned of duplicates that are in specific categories
const BULK_INVENTORY = [
  {
    "name": "Sour Apple Killer",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Sour-apple-killer-strain-1-500x500.jpg",
    "info": "THC: 24-30% | Apple/Candy/Citrus | Batch: Dec 20, 2025",
    "pricing_tiers": { "1 Ounce": 30.00, "Quarter Pound": 96.00, "Half Pound": 139.32, "Pound": 258.00 }
  },
  {
    "name": "Afghani Pink",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghani-pink-strain-500x500.jpg",
    "info": "THC: 24-31% | Diesel/Gas/Skunk | Batch: Dec 20, 2025",
    "pricing_tiers": { "1 Ounce": 107.56, "Quarter Pound": 344.19, "Half Pound": 499.50, "Pound": 925.00 }
  },
  {
    "name": "Ahi Tuna Kush",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/woocommerce-placeholder-500x500.png",
    "info": "THC: 24-30% | Citrus/Gas/Kush | Batch: Jan 16, 2026",
    "pricing_tiers": { "1 Ounce": 101.74, "Quarter Pound": 325.58, "Half Pound": 472.50, "Pound": 875.00 }
  },
  {
    "name": "Astro Pink Kush",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Atf-strain-500x500.jpg",
    "info": "THC: 25-30% | Berry/Candy/Vanilla | Batch: Jan 7, 2025",
    "pricing_tiers": { "1 Ounce": 104.65, "Quarter Pound": 334.88, "Half Pound": 486.00, "Pound": 900.00 }
  },
  {
    "name": "Ayahuasca Purple",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/ayahuasca-purple-strain-500x500.jpg",
    "info": "THC: 24-30% | Mango/Lavender/Nutty | Batch: Jan 14, 2026",
    "pricing_tiers": { "1 Ounce": 98.84, "Quarter Pound": 316.28, "Half Pound": 459.00, "Pound": 850.00 }
  },
  {
    "name": "Black Cherry OG",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Black-chery-og-strain-500x500.jpg",
    "info": "THC: 24-30% | Berry/Fruity/Woody | Batch: Jan 9, 2026",
    "pricing_tiers": { "1 Ounce": 98.84, "Quarter Pound": 316.28, "Half Pound": 459.00, "Pound": 850.00 }
  }
];

// Helper to parse info string
const parseInfo = (info: string) => {
  const thcMatch = info.match(/THC:\s*([\d.-]+)%/);
  const thc = thcMatch ? parseFloat(thcMatch[1].split('-')[1] || thcMatch[1]) : 25;
  
  const flavorMatch = info.match(/\| (.*?) \|/);
  const flavors = flavorMatch ? flavorMatch[1].split('/').map(s => s.trim()) : ['Earth', 'Pine'];

  return { thc, flavors };
};

// Process Bulk Inventory into Product Format
const PROCESSED_INVENTORY: Product[] = BULK_INVENTORY.map((item, index) => {
  const { thc, flavors } = parseInfo(item.info);
  
  // Transform pricing tiers into variants
  const variants = Object.entries(item.pricing_tiers).map(([weight, price]) => ({
    weight,
    price
  }));

  // Determine Type (Indica/Sativa/Hybrid) - Heuristic based on name or random distribution for mock data stability
  let type = StrainType.HYBRID;
  if (item.name.toLowerCase().includes('indica') || item.name.toLowerCase().includes('pink') || item.name.toLowerCase().includes('death')) type = StrainType.INDICA;
  else if (item.name.toLowerCase().includes('sativa') || item.name.toLowerCase().includes('haze')) type = StrainType.SATIVA;
  else if (index % 3 === 0) type = StrainType.INDICA;

  return {
    id: item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: item.name,
    image: item.image,
    description: item.info, // Keeping raw info as description for accuracy
    type,
    category: 'Cannabis',
    price: item.pricing_tiers["1 Ounce"], // Base price is 1 Ounce
    thcPercent: thc,
    flavor: flavors,
    inStock: true,
    rating: 4.8 + (index % 3) * 0.1, // Mock rating
    reviews: 20 + index * 5, // Mock reviews
    variants: variants
  };
});

// NEW HYBRID PRODUCTS
const NEW_HYBRID_DATA = [
  { "name": "Alaskan Thunder Fuck", "slug": "alaskan-thunder-fuck", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Astro-pink-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 22 }, { "weight": "Quarter Pound", "price": 62.50 }, { "weight": "Half Pound", "price": 125 }, { "weight": "Pound", "price": 250 } ] },
  { "name": "Alien Cookies", "slug": "alien-cookies", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Alien-cookies-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 65 }, { "weight": "Quarter Pound", "price": 193.75 }, { "weight": "Half Pound", "price": 387.50 }, { "weight": "Pound", "price": 775 } ] },
  { "name": "Banana Punch AAAA+ Hybrid Craft", "slug": "banana-punch-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Banana-punch-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 85 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "Black Widow", "slug": "black-widow", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Black-widow-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 55 }, { "weight": "Quarter Pound", "price": 175 }, { "weight": "Half Pound", "price": 350 }, { "weight": "Pound", "price": 700 } ] },
  { "name": "Blue Hawaiian AAAA+ Hybrid Craft", "slug": "blue-hawaiian-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blue-hawaiian-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 85 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "Blueberry AK", "slug": "blueberry-ak", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Blueberry-ak-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 8 }, { "weight": "Quarter Pound", "price": 6 }, { "weight": "Half Pound", "price": 12 }, { "weight": "Pound", "price": 24 } ] },
  { "name": "Bruce Banner", "slug": "bruce-banner", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Bruce-banner-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 70 }, { "weight": "Quarter Pound", "price": 212.50 }, { "weight": "Half Pound", "price": 425 }, { "weight": "Pound", "price": 850 } ] },
  { "name": "Butterscotch", "slug": "butterscotch", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Butterscotch-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 68 }, { "weight": "Quarter Pound", "price": 206.25 }, { "weight": "Half Pound", "price": 412.50 }, { "weight": "Pound", "price": 825 } ] },
  { "name": "Big Drip", "slug": "big-drip", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Big-drip-strain-500x500.jpg", "category": "Indica", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Cereal Milk", "slug": "cereal-milk-new", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Cereal-milk-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 75 }, { "weight": "Quarter Pound", "price": 225 }, { "weight": "Half Pound", "price": 450 }, { "weight": "Pound", "price": 900 } ] },
  { "name": "Dream Wedding", "slug": "dream-wedding", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Dream-wedding-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 60 }, { "weight": "Quarter Pound", "price": 181.25 }, { "weight": "Half Pound", "price": 362.50 }, { "weight": "Pound", "price": 725 } ] },
  { "name": "Fish Scale AAAA+ Hybrid Craft", "slug": "fish-scale-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fish-scale-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 88 }, { "weight": "Quarter Pound", "price": 256.25 }, { "weight": "Half Pound", "price": 512.50 }, { "weight": "Pound", "price": 1025 } ] },
  { "name": "Fortune Cookies", "slug": "fortune-cookies", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Fortune-cookies-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Starburst", "slug": "starburst", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Star-brust-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 55 }, { "weight": "Quarter Pound", "price": 175 }, { "weight": "Half Pound", "price": 350 }, { "weight": "Pound", "price": 700 } ] },
  { "name": "Gelato #33", "slug": "gelato-33", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Gelato33-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Girl Scout Cookies", "slug": "girl-scout-cookies", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Girl-scout-cookies-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 15 }, { "weight": "Quarter Pound", "price": 20.25 }, { "weight": "Half Pound", "price": 40.50 }, { "weight": "Pound", "price": 81 } ] },
  { "name": "God’s Green Crack", "slug": "gods-green-crack", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Gods-green-crack-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 72 }, { "weight": "Quarter Pound", "price": 218.75 }, { "weight": "Half Pound", "price": 437.50 }, { "weight": "Pound", "price": 875 } ] },
  { "name": "Grape Ape AAAA+ Hybrid Craft", "slug": "grape-ape-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-ape-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 250 }, { "weight": "Half Pound", "price": 500 }, { "weight": "Pound", "price": 1000 } ] },
  { "name": "Grape Cake AAAA+ Hybrid Craft", "slug": "grape-cake-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Grape-cake-craft-strain-1-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 88 }, { "weight": "Quarter Pound", "price": 256.25 }, { "weight": "Half Pound", "price": 512.50 }, { "weight": "Pound", "price": 1025 } ] },
  { "name": "Kombucha AAAA+ Hybrid Craft", "slug": "kombucha-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Kombucha-craft-strain-1-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "MAC 1", "slug": "mac-1", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Mac-1-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 60 }, { "weight": "Quarter Pound", "price": 181.25 }, { "weight": "Half Pound", "price": 362.50 }, { "weight": "Pound", "price": 725 } ] },
  { "name": "Mac 10", "slug": "mac-10", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/mac-10-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 12 }, { "weight": "Quarter Pound", "price": 11.25 }, { "weight": "Half Pound", "price": 22.50 }, { "weight": "Pound", "price": 45 } ] },
  { "name": "MACFlurry AAAA+ Hybrid Craft", "slug": "macflurry-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Macflurry-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "Miracle Alien Cookies AAAA+ Hybrid Craft", "slug": "miracle-alien-cookies-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Miracle-alien-cookies-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "OMFG", "slug": "omfg", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Omfg-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 72 }, { "weight": "Quarter Pound", "price": 218.75 }, { "weight": "Half Pound", "price": 437.50 }, { "weight": "Pound", "price": 875 } ] },
  { "name": "Peachy Mack", "slug": "peachy-mack", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Peachy-Mack-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Fancy Funk AAAA+ Hybrid Craft", "slug": "fancy-funk-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Fancy-funk-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "Purple Space Cookies AAAA+ Hybrid Craft", "slug": "purple-space-cookies-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purpl-space-cookies-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 12 }, { "weight": "Quarter Pound", "price": 16.75 }, { "weight": "Half Pound", "price": 33.50 }, { "weight": "Pound", "price": 67 } ] },
  { "name": "Sugar Cookie", "slug": "sugar-cookie", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Sugar-cookies-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 70 }, { "weight": "Quarter Pound", "price": 212.50 }, { "weight": "Half Pound", "price": 425 }, { "weight": "Pound", "price": 850 } ] },
  { "name": "Purple Blizzard AAAA+ Hybrid Craft", "slug": "purple-blizzard-aaaa-hybrid-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Purple-blizzard-c-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 250 }, { "weight": "Half Pound", "price": 500 }, { "weight": "Pound", "price": 1000 } ] },
  { "name": "Temptation AAAA+ Indica Craft", "slug": "temptation-aaaa-indica-craft", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Temptation-craft-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 82 }, { "weight": "Quarter Pound", "price": 243.75 }, { "weight": "Half Pound", "price": 487.50 }, { "weight": "Pound", "price": 975 } ] },
  { "name": "Trophy Wife", "slug": "trophy-wife", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Trophy-wife-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Tropicana Jet Fuel", "slug": "tropicana-jet-fuel", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Tropicana-jet-fuel-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "White Diamond", "slug": "white-diamond", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/White-diamond-strain-1-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 32 }, { "weight": "Quarter Pound", "price": 104.50 }, { "weight": "Half Pound", "price": 209 }, { "weight": "Pound", "price": 418 } ] },
  { "name": "Rainy Lady", "slug": "rainy-lady", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Rainy-lady-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 66 }, { "weight": "Quarter Pound", "price": 200 }, { "weight": "Half Pound", "price": 400 }, { "weight": "Pound", "price": 800 } ] },
  { "name": "Unicorn Poop", "slug": "unicorn-poop", "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Unicorn-poop-strain-500x500.jpg", "category": "Hybrid", "variants": [ { "weight": "Ounce", "price": 70 }, { "weight": "Quarter Pound", "price": 212.50 }, { "weight": "Half Pound", "price": 425 }, { "weight": "Pound", "price": 850 } ] }
];

// NEW INDICA PRODUCTS
const NEW_INDICA_DATA = [
  {
    "name": "94 Monkey",
    "slug": "94-monkey",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/94-monkey-strain-500x500.jpg",
    "category": "Indica",
    "description": "An AAAA- graded Indica featuring a perfect semi-dense cure with hints of blueberry and a diesel-nutty aroma. Testing between 23-29% THC, it is highly effective for chronic pain and insomnia relief. Batch Date: Jan 8, 2026.",
    "variants": [
      { "weight": "Ounce", "price": 48.44 },
      { "weight": "Quarter Pound", "price": 193.75 },
      { "weight": "Half Pound", "price": 387.50 },
      { "weight": "Pound", "price": 775 }
    ]
  },
  {
    "name": "94 Octane",
    "slug": "94-octane",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/11/94-octane-strain-1-500x500.jpg",
    "category": "Indica",
    "description": "This potent Indica delivers a heavy skunky-lemon punch with a THC range of 25-30%. Ideal for deep stress relief and physical inflammation, it boasts a semi-dense cure and perfect floral-earthy notes. Batch Date: Jan 13, 2025.",
    "variants": [
      { "weight": "Ounce", "price": 54.69 },
      { "weight": "Quarter Pound", "price": 218.75 },
      { "weight": "Half Pound", "price": 437.50 },
      { "weight": "Pound", "price": 875 }
    ]
  },
  {
    "name": "Ace Killer OG",
    "slug": "ace-killer-og",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/ace-killer-og-strain-500x500.jpg",
    "category": "Indica",
    "description": "An AAAA- OG cross with a diesel and spicy herbal profile. With THC levels at 23-29%, this strain is a go-to for battling nausea and depression while providing a heavy body stone. Batch Date: Jan 14, 2026.",
    "variants": [
      { "weight": "Ounce", "price": 50 },
      { "weight": "Quarter Pound", "price": 200 },
      { "weight": "Half Pound", "price": 400 },
      { "weight": "Pound", "price": 800 }
    ]
  },
  {
    "name": "Afghani Death Bubba",
    "slug": "afghani-death-bubba",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/afghani-death-bubba-strain-500x500.jpg",
    "category": "Indica",
    "description": "A heavy-hitting 24-30% THC Indica that combines deep spicy-grape flavors with a semi-dense cure. It is specifically formulated to assist with muscle spasms and severe insomnia. Batch Date: Dec 31, 2025.",
    "variants": [
      { "weight": "Ounce", "price": 53.13 },
      { "weight": "Quarter Pound", "price": 212.50 },
      { "weight": "Half Pound", "price": 425 },
      { "weight": "Pound", "price": 850 }
    ]
  },
  {
    "name": "Punch Funk AAAA+ Indica Craft",
    "slug": "punch-funk-aaaa-indica-craft",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/punch-funk-craft-strain-500x500.jpg",
    "category": "Craft Indica",
    "description": "Premium Craft flowers featuring tropical pineapple and grape notes with a massive 24-31%+ THC potency. This top-shelf selection is perfect for managing high-stress levels and chronic pain. Batch Date: Dec 31, 2025.",
    "variants": [
      { "weight": "Ounce", "price": 60.94 },
      { "weight": "Quarter Pound", "price": 243.75 },
      { "weight": "Half Pound", "price": 487.50 },
      { "weight": "Pound", "price": 975 }
    ]
  },
  {
    "name": "Bombsicle AAAA+ Indica Craft",
    "slug": "bombsicle-aaaa-indica-craft",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/bombsicle-craft-strain-500x500.jpg",
    "category": "Craft Indica",
    "description": "One of the most potent craft strains available, testing up to 33% THC. Expect a sugary strawberry and cheesy profile that melts away migraines and deep-seated anxiety instantly. Batch Date: Dec 19, 2025.",
    "variants": [
      { "weight": "Ounce", "price": 67.19 },
      { "weight": "Quarter Pound", "price": 268.75 },
      { "weight": "Half Pound", "price": 537.50 },
      { "weight": "Pound", "price": 1075 }
    ]
  },
  {
    "name": "Grand Daddy Purple",
    "slug": "grand-daddy-purple",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/grandaddy-purple-strain-500x500.jpg",
    "category": "Indica",
    "description": "The classic GDP with a semi-dense cure and deep purple floral notes. Boasting 24-30% THC, it is the gold standard for treating arthritis, inflammation, and stress. Batch Date: Jan 7, 2026.",
    "variants": [
      { "weight": "Ounce", "price": 53.13 },
      { "weight": "Quarter Pound", "price": 212.50 },
      { "weight": "Half Pound", "price": 425 },
      { "weight": "Pound", "price": 850 }
    ]
  }
];

// NEW MIXED BATCH (Sativa, Hybrid, AAAA)
const NEW_MIXED_BATCH = [
  {
    "name": "Alaskan Thunder Fuck",
    "slug": "alaskan-thunder-fuck",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Astro-pink-strain-500x500.jpg",
    "category": "Hybrid",
    "description": "A legendary hybrid known for its intense berry and woody aroma. Testing at 24-30% THC, it provides a semi-dense cure that is highly effective for managing Bipolar Disorder, depression, and chronic stress. Batch Date: Jan 7, 2026.",
    "variants": [
      { "weight": "Ounce", "price": 45.31 },
      { "weight": "Quarter Pound", "price": 181.25 },
      { "weight": "Half Pound", "price": 362.50 },
      { "weight": "Pound", "price": 725 }
    ]
  },
  {
    "name": "Candyland",
    "slug": "candyland",
    "image_url": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Candy-Land-strain-500x500.jpg",
    "category": "Sativa",
    "description": "A top-tier Sativa with a 4.82