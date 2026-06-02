// Seeding initial list of 20 fashion items
const initialProducts = [
  // Men's Wear
  {
    id: "m1",
    name: "Classic Wool Blend Overcoat",
    category: "Men's Wear",
    brand: "Heritage Co.",
    image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=600&auto=format&fit=crop",
    price: 18999,
    description: "Elevate your cold-weather style with this premium wool blend overcoat. Designed with a tailored fit, notched lapels, and smooth inner lining for ultimate comfort and sophistication.",
    stock: 15,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["#2C3E50", "#7F8C8D", "#1C2833"],
    colorNames: ["Navy Blue", "Heather Grey", "Charcoal Black"],
    rating: 4.8
  },
  {
    id: "m2",
    name: "Slim Fit Stretch Denim Jacket",
    category: "Men's Wear",
    brand: "Denim Lab",
    image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=600&auto=format&fit=crop",
    price: 7999,
    description: "A timeless outerwear essential. Crafted from premium ring-spun cotton with a hint of stretch for active comfort. Features classic button closures and chest pockets.",
    stock: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: ["#3498DB", "#2980B9"],
    colorNames: ["Light Wash", "Classic Indigo"],
    rating: 4.6
  },
  {
    id: "m3",
    name: "Minimalist Linen Casual Shirt",
    category: "Men's Wear",
    brand: "Breeze",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop",
    price: 4999,
    description: "Stay cool and sharp. Crafted from 100% breathable linen, this shirt features a clean band collar, single chest pocket, and a relaxed tailored drape suitable for warm days.",
    stock: 18,
    sizes: ["S", "M", "L", "XL"],
    colors: ["#ECF0F1", "#D5DBDB", "#FCF3CF"],
    colorNames: ["Pure White", "Oatmeal", "Warm Sand"],
    rating: 4.4
  },
  {
    id: "m4",
    name: "Premium Cotton Cargo Jogger",
    category: "Men's Wear",
    brand: "Urban Fit",
    image: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=600&auto=format&fit=crop",
    price: 5999,
    description: "The ultimate blend of utilitarian function and streetwear style. Features an elasticized drawstring waist, rib-knit cuffs, and deep multi-purpose cargo utility pockets.",
    stock: 25,
    sizes: ["S", "M", "L", "XL"],
    colors: ["#27AE60", "#2C3E50", "#212F3D"],
    colorNames: ["Olive Green", "Midnight Navy", "Stealth Black"],
    rating: 4.5
  },
  {
    id: "m5",
    name: "Heavyweight Cotton Hoodie",
    category: "Men's Wear",
    brand: "Essentials",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    price: 6499,
    description: "Engineered for maximum coziness. Constructed from 450GSM loopback cotton, featuring a double-lined hood, robust kangaroo pocket, and premium thick ribbed hems.",
    stock: 30,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#BDC3C7", "#7F8C8D", "#1C2833"],
    colorNames: ["Heather Grey", "Slate Blue", "Pitch Black"],
    rating: 4.9
  },

  // Women's Wear
  {
    id: "w1",
    name: "Elegant Pleated Midi Dress",
    category: "Women's Wear",
    brand: "Aura Haute",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    price: 11999,
    description: "Captivate at any gathering. This pleated midi dress features an elegant wrap-around V-neckline, flattering cinched tie-waist, and a flowy accordion pleated skirt.",
    stock: 12,
    sizes: ["XS", "S", "M", "L"],
    colors: ["#E74C3C", "#9B59B6", "#111827"],
    colorNames: ["Ruby Crimson", "Royal Lavender", "Midnight Noir"],
    rating: 4.9
  },
  {
    id: "w2",
    name: "Oversized Cashmere Turtleneck",
    category: "Women's Wear",
    brand: "Luxe Knit",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop",
    price: 14999,
    description: "Spun from 100% fine Mongolian cashmere. Incredible warmth-to-weight ratio with a soft, luxurious hand-feel. Features drop shoulders and stylish side slit details.",
    stock: 8,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#F5CBA7", "#D5F5E3", "#E5E7E9"],
    colorNames: ["Warm Beige", "Soft Mint", "Cloud Grey"],
    rating: 4.8
  },
  {
    id: "w3",
    name: "High-Waisted Tailored Trousers",
    category: "Women's Wear",
    brand: "Atelier V",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop",
    price: 8999,
    description: "Sleek and professional. These high-rise trousers are tailored with a wide-leg profile, front crease lines, structured belt loops, and a hidden zip-fly closure.",
    stock: 14,
    sizes: ["XS", "S", "M", "L"],
    colors: ["#1C2833", "#E5E7E9", "#A04000"],
    colorNames: ["Classic Black", "Alabaster Cream", "Terracotta"],
    rating: 4.5
  },
  {
    id: "w4",
    name: "Vegan Leather Biker Jacket",
    category: "Women's Wear",
    brand: "Rebel Edge",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
    price: 12999,
    description: "Add an edge to your outfit. Crafted from premium eco-friendly polyurethane vegan leather. Embellished with asymmetrical zip detailing and snap collar details.",
    stock: 10,
    sizes: ["S", "M", "L"],
    colors: ["#111827", "#78281F"],
    colorNames: ["Stealth Black", "Oxblood Red"],
    rating: 4.7
  },
  {
    id: "w5",
    name: "Chiffon Floral Summer Blouse",
    category: "Women's Wear",
    brand: "Bloom",
    image: "https://images.unsplash.com/photo-1534126511673-b6899657816a?q=80&w=600&auto=format&fit=crop",
    price: 4499,
    description: "A breezy floral fantasy. Made from lightweight chiffon fabric, detailed with subtle ruffles along the cuffs, sheer puff sleeves, and a feminine round button neckline.",
    stock: 20,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#F9E79F", "#FDEDEC"],
    colorNames: ["Primrose Yellow", "Blossom Pink"],
    rating: 4.3
  },

  // Kids Wear
  {
    id: "k1",
    name: "Kids Unisex Denim Overalls",
    category: "Kids Wear",
    brand: "TinyTots",
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop",
    price: 3999,
    description: "Durable and play-proof denim overalls with adjustable shoulder buckles, triple-needle stitching, and front utility pockets. Perfect for active kids.",
    stock: 16,
    sizes: ["2T", "3T", "4T", "5T", "6-7Y"],
    colors: ["#2E86C1", "#5Dade2"],
    colorNames: ["Medium Indigo", "Acid Wash"],
    rating: 4.7
  },
  {
    id: "k2",
    name: "Organic Cotton Pyjama Set",
    category: "Kids Wear",
    brand: "SnuggleBug",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop",
    price: 2999,
    description: "Soft, organic cotton two-piece pyjama set with playful animal patterns. Designed with flatlock seams and tagless label tags to prevent skin irritation.",
    stock: 30,
    sizes: ["2T", "3T", "4T", "5T", "6-7Y", "8-9Y"],
    colors: ["#AED6F1", "#F9E79F", "#F5B7B1"],
    colorNames: ["Sky Animal Print", "Sunny Giraffe", "Pink Bunny"],
    rating: 4.9
  },
  {
    id: "k3",
    name: "Toddler Hooded Puffer Vest",
    category: "Kids Wear",
    brand: "TinyTots",
    image: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?q=80&w=600&auto=format&fit=crop",
    price: 4599,
    description: "Water-resistant, padded puffer vest filled with warm synthetic down. Features a fully-lined removable hood and cozy hand-warmer fleece pockets.",
    stock: 12,
    sizes: ["3T", "4T", "5T", "6-7Y"],
    colors: ["#E74C3C", "#F39C12", "#34495E"],
    colorNames: ["Fire Engine Red", "Sporty Orange", "Midnight Navy"],
    rating: 4.5
  },
  {
    id: "k4",
    name: "Kids Floral Party Tulle Dress",
    category: "Kids Wear",
    brand: "MiniPrincess",
    image: "https://images.unsplash.com/photo-1546015720-b8b30df5aa27?q=80&w=600&auto=format&fit=crop",
    price: 4999,
    description: "A dream-like tulle dress complete with floral bodice lace, multiple layered net skirts for gorgeous puffiness, and a satin sash belt with bow.",
    stock: 10,
    sizes: ["4T", "5T", "6-7Y", "8-9Y"],
    colors: ["#EBDEF0", "#FDEDEC"],
    colorNames: ["Lavender Lilac", "Princess Blush"],
    rating: 4.8
  },
  {
    id: "k5",
    name: "Active Comfort Fleece Tracksuit",
    category: "Kids Wear",
    brand: "SportySparks",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop",
    price: 4299,
    description: "Cozy crewneck sweatshirt and elasticized jogger pants set. Made of cotton-polyester tech fleece designed for warm play on chilly autumn afternoons.",
    stock: 18,
    sizes: ["4T", "5T", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["#239B56", "#2C3E50", "#E74C3C"],
    colorNames: ["Forest Green", "Sporty Navy", "Active Red"],
    rating: 4.6
  },

  // Accessories
  {
    id: "a1",
    name: "Italian Leather Minimalist Wallet",
    category: "Accessories",
    brand: "Vanguard",
    image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=600&auto=format&fit=crop",
    price: 3499,
    description: "Handcrafted from top-grain Italian leather, this slim wallet features 6 card slots, a cash compartment, and advanced RFID blocking safeguards.",
    stock: 40,
    sizes: ["One Size"],
    colors: ["#6E2C00", "#1C2833"],
    colorNames: ["Tan Brown", "Stealth Black"],
    rating: 4.8
  },
  {
    id: "a2",
    name: "Classic Tortoise Polarized Sunglasses",
    category: "Accessories",
    brand: "Vanguard",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop",
    price: 5499,
    description: "Retro square frames featuring tortoiseshell colors and premium TAC polarized lenses with full UV400 radiation protection. Extremely lightweight and impact resistant.",
    stock: 25,
    sizes: ["One Size"],
    colors: ["#D35400", "#111827"],
    colorNames: ["Tortoise Shell", "Glossy Black"],
    rating: 4.7
  },
  {
    id: "a3",
    name: "Waterproof Explorer Backpack",
    category: "Accessories",
    brand: "Urban Fit",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    price: 6999,
    description: "Ergonomic commute backpack constructed with 900D waterproof ballistic nylon. Includes a protective 16-inch padded laptop pocket and USB charger access.",
    stock: 15,
    sizes: ["One Size"],
    colors: ["#2C3E50", "#5D6D7E", "#212F3D"],
    colorNames: ["Navy Blue", "Slate Grey", "Carbon Black"],
    rating: 4.6
  },
  {
    id: "a4",
    name: "Ribbed Wool Knit Beanie",
    category: "Accessories",
    brand: "Luxe Knit",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop",
    price: 2499,
    description: "A super snug, stretchy ribbed beanie made from Merino wool blend. Features a folded cuff design with an elegant leather logo patch detailing.",
    stock: 50,
    sizes: ["One Size"],
    colors: ["#D5F5E3", "#BDC3C7", "#F5CBA7"],
    colorNames: ["Sage Green", "Charcoal Grey", "Mustard Yellow"],
    rating: 4.5
  },
  {
    id: "a5",
    name: "Chrono Heritage Steel Watch",
    category: "Accessories",
    brand: "Chrono Luxe",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop",
    price: 19999,
    description: "A masterclass in luxury timepiece craftsmanship. Complete with a surgical stainless steel casing, sapphire crystal glass, Japanese quartz mechanism, and 5ATM waterproof certification.",
    stock: 10,
    sizes: ["One Size"],
    colors: ["#D5D8DC", "#F4D03F"],
    colorNames: ["Sterling Silver", "Imperial Gold"],
    rating: 4.9
  }
];

// Initialize dynamic sync load
const saved = localStorage.getItem("stylehub_catalog_products");
let initialCatalog = initialProducts;

if (saved) {
  try {
    const parsed = JSON.parse(saved);
    // If the cached list contains any of our old broken image references, upgrade/reset it
    const hasBrokenImage = parsed.some(p => p.image && (
      p.image.includes("1574164904299") || // old turtleneck
      p.image.includes("1515488042361") || // old pyjama
      p.image.includes("1627123424538") || // old wallet
      p.image.includes("1576871337622")    // old beanie
    ));
    
    if (hasBrokenImage) {
      localStorage.setItem("stylehub_catalog_products", JSON.stringify(initialProducts));
      initialCatalog = initialProducts;
    } else {
      initialCatalog = parsed;
    }
  } catch (e) {
    localStorage.setItem("stylehub_catalog_products", JSON.stringify(initialProducts));
  }
} else {
  localStorage.setItem("stylehub_catalog_products", JSON.stringify(initialProducts));
}

export const mockProducts = initialCatalog;
