// Menu seed data. Used as a fallback before MongoDB is connected,
// and by the seed script to fill the database later.
// price = BDT, VAT inclusive. spice: "mild" | "hot" | null

import { dishImages } from "./dish-images";

export const categories = [
  { id: "appetizers", name: "Appetizers", zh: "点心", blurb: "Dim sum, dumplings & crispy bites" },
  { id: "soups", name: "Soups", zh: "汤", blurb: "Slow broths, warm bowls" },
  { id: "rice-noodles", name: "Rice & Noodles", zh: "饭面", blurb: "Wok-tossed and comforting" },
  { id: "chicken", name: "Chicken", zh: "鸡", blurb: "From nanban to Sichuan" },
  { id: "beef", name: "Beef", zh: "牛", blurb: "Charred, glazed, saucy" },
  { id: "seafood", name: "Seafood", zh: "海鲜", blurb: "Prawn, crab, squid & fish" },
  { id: "veggies", name: "Veggies", zh: "素", blurb: "Plant-based plates" },
  { id: "drinks", name: "Drinks", zh: "饮", blurb: "Iced teas & more" },
  { id: "desserts", name: "Desserts", zh: "甜", blurb: "Something sweet to finish" },
];

const toSlug = (name) =>
  name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const d = (category, name, price, opts = {}) => ({
  slug: toSlug(name),
  category,
  name,
  price,
  pieces: opts.pcs ?? null,
  description: opts.desc ?? "",
  featured: !!opts.featured,
  spice: opts.spice ?? null,
  veg: !!opts.veg,
  image: opts.image ?? dishImages[toSlug(name)] ?? null,
});

export const menu = [
  // Appetizers
  d("appetizers", "Chicken & Prawn Sui Mai", 415, { pcs: 5, desc: "Open-top steamed dumplings of chicken and prawn." }),
  d("appetizers", "Chicken Lemongrass Sui Mai", 410, { pcs: 5, desc: "Steamed chicken sui mai lifted with lemongrass." }),
  d("appetizers", "Nori-Wrapped Prawn Sui Mai", 470, { pcs: 4, featured: true, desc: "Prawn sui mai wrapped in a ribbon of nori." }),
  d("appetizers", "Hargao", 470, { pcs: 5, featured: true, desc: "Classic translucent prawn dumplings." }),
  d("appetizers", "Beef & Mushroom Dumpling", 450, { pcs: 5, desc: "Juicy beef and mushroom, steamed." }),
  d("appetizers", "Hainanese Chicken Dumpling", 410, { pcs: 5, desc: "The flavours of Hainanese chicken, folded into a dumpling." }),
  d("appetizers", "Wonton in Chili Oil", 415, { pcs: 5, featured: true, spice: "hot", desc: "Silky wontons sitting in fragrant red chili oil." }),
  d("appetizers", "Chicken Cheung Fun", 410, { featured: true, desc: "Steamed rice noodle rolls with chicken and a light soy sauce." }),
  d("appetizers", "Beef & Basil Potsticker", 455, { pcs: 5, desc: "Pan-fried beef dumplings with basil." }),
  d("appetizers", "Chicken & Basil Potsticker", 410, { pcs: 5, desc: "Pan-fried chicken dumplings with basil." }),
  d("appetizers", "Corn & Cream Cheese Dumpling", 370, { pcs: 5, veg: true, desc: "Sweet corn and cream cheese, steamed." }),
  d("appetizers", "Crispy Chicken Cabbage Roll", 410, { pcs: 4, featured: true, desc: "Golden fried rolls with chicken and cabbage." }),
  d("appetizers", "Crispy Beef Cabbage Roll", 470, { pcs: 4, featured: true, desc: "Golden fried rolls with beef and cabbage." }),
  d("appetizers", "Crispy Prawn Cabbage Roll", 470, { pcs: 4, featured: true, desc: "Golden fried rolls with prawn and cabbage." }),
  d("appetizers", "Prawn Tempura", 730, { pcs: 5, desc: "Light, crisp battered prawns." }),
  d("appetizers", "Prawn & Cream Cheese Rangoon", 445, { pcs: 5, featured: true, desc: "Crispy parcels of prawn and cream cheese." }),
  d("appetizers", "Vegetable Dumplings", 375, { pcs: 5, veg: true, desc: "Steamed seasonal vegetable dumplings." }),
  d("appetizers", "Fish Cake", 470, { pcs: 4, desc: "Pan-seared Asian-style fish cakes." }),

  // Soups
  d("soups", "Beef Noodles Soup", 450, { desc: "Beef, greens and noodles in a deep broth." }),
  d("soups", "Chicken Wonton Soup", 430, { desc: "Wontons, chicken balls and mushroom in lemongrass broth." }),
  d("soups", "Seafood Soup", 450, { desc: "Prawn, squid, octopus and mushroom in a clear soup." }),

  // Rice & Noodles
  d("rice-noodles", "Steamed Rice", 180),
  d("rice-noodles", "Egg Fried Rice", 245, { desc: "Add chicken, beef or seafood." }),
  d("rice-noodles", "YCD Special Fried Rice", 500, { featured: true, spice: "hot", desc: "Naga-spiced fried rice with chicken, beef and prawn." }),
  d("rice-noodles", "House Special Chicken Noodles", 470, { desc: "Wok-tossed noodles, spicy or regular." }),
  d("rice-noodles", "House Special Beef Noodles", 515, { desc: "Wok-tossed beef noodles, spicy or regular." }),
  d("rice-noodles", "Hot Seafood Noodles", 510, { featured: true, spice: "mild", desc: "Flat rice noodles in garlic-chili paste with prawn, octopus and fish cake." }),
  d("rice-noodles", "Beef Bulgogi Rice Bowl", 620, { featured: true, desc: "Egg fried rice topped with beef bulgogi and stir-fried greens." }),
  d("rice-noodles", "Ginger Chicken Rice Bowl", 585, { desc: "Egg fried rice with soy-glazed ginger chicken." }),
  d("rice-noodles", "Seafood Rice Bowl", 625, { featured: true, desc: "Prawn fried rice with chili fish and prawn tempura." }),

  // Chicken
  d("chicken", "Chicken Nanban", 495, { featured: true, desc: "Crispy fried chicken with house nanban sauce." }),
  d("chicken", "Kimchi Chicken", 470, { spice: "mild", desc: "Spicy chicken strips with kimchi and tofu." }),
  d("chicken", "Sichuan Cashew Chicken", 480, { spice: "mild", desc: "Chicken, cashews and the tingle of Sichuan pepper." }),
  d("chicken", "Chicken in Black Pepper Sauce", 480, { desc: "Chicken and shiitake in a peppery gravy." }),
  d("chicken", "Sriracha Chicken & Mushroom", 495, { featured: true, spice: "hot", desc: "Chicken thigh and mushrooms in a sticky, sour-spicy glaze." }),
  d("chicken", "Soy Glazed Ginger Chicken", 480, { featured: true, desc: "Chicken thigh wok-tossed with soy and ginger." }),

  // Beef
  d("beef", "Beef Bulgogi", 670, { featured: true, desc: "Korean-style beef with a gentle sweet heat." }),
  d("beef", "Sapo Beef with Shiitake", 650, { desc: "Beef and shiitake braised in sapo sauce." }),
  d("beef", "Wok Charred Beef", 675, { featured: true, desc: "Smoky beef with peppers and spring onion." }),
  d("beef", "Beef and Broccoli in Black Bean Sauce", 610),

  // Seafood
  d("seafood", "Stir-Fried Calamari", 500, { featured: true, spice: "mild", desc: "Squid tossed in a spicy red pepper sauce." }),
  d("seafood", "Oriental Chili Fish", 495, { spice: "mild", desc: "Sea fish and capsicum in chili oil and soy." }),
  d("seafood", "Hunan Prawn", 590, { spice: "mild", desc: "Prawns in chili-garlic and soy." }),
  d("seafood", "Naga Prawn", 590, { featured: true, spice: "hot", desc: "Prawns with garlic, naga and chili paste." }),
  d("seafood", "Fisherman's Basket", 575, { desc: "Fish, squid and shrimp with basil and peppers." }),
  d("seafood", "Seafood BBQ", 600, { featured: true, desc: "Grilled crab, prawn and octopus in house sauce." }),
  d("seafood", "YCD Special Chili Crab", 600, { featured: true, spice: "hot", desc: "Crab in a rich, spicy savoury sauce." }),

  // Veggies
  d("veggies", "Black Mushroom Salad", 410, { veg: true }),
  d("veggies", "Soy Glazed Tofu in Nanban Sauce", 415, { veg: true, featured: true }),
  d("veggies", "Sweet & Spicy Veg Tempura", 355, { veg: true, spice: "mild" }),
  d("veggies", "Stir-Fried Kangkong", 350, { veg: true, featured: true }),
  d("veggies", "YCD Special Veg Bowl", 415, { veg: true, featured: true }),

  // Drinks
  d("drinks", "Iced Tea", 265, { desc: "Peach, wild berries, lychee or apple mint." }),
  d("drinks", "Thai Milk Iced Tea", 285, { featured: true }),
  d("drinks", "Soft Drinks", null, { desc: "MRP" }),
  d("drinks", "Mineral Water", null, { desc: "MRP" }),

  // Desserts
  d("desserts", "Brownie", 170, { desc: "Add a scoop of ice cream for ৳55." }),
  d("desserts", "Red Rubies in Coconut Milk", 280),
  d("desserts", "Sweet Sesame Crisps", 250),
];

export const formatPrice = (p) => (p == null ? "MRP" : `৳${p.toLocaleString("en-BD")}`);
