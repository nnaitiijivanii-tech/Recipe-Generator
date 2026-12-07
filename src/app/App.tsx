import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X, ChefHat, Sparkles, Clock, Users, Flame, Zap,
  Beef, Leaf, Wheat, Milk, Salad, Apple, Fish,
  CheckCircle2, RefreshCw, Star, ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Ingredient { name: string; emoji: string; color: string }
interface Recipe {
  name: string; tagline: string; image: string; time: string;
  servings: number; difficulty: string; difficultyColor: string;
  ingredients: string[]; steps: string[];
  nutrition: { calories: number; protein: number; carbs: number; fat: number; fiber: number; sodium: number };
  tags: string[]; accentColor: string; gradientFrom: string; gradientTo: string;
}

// ─── Ingredient Categories ────────────────────────────────────────────────────
const CATEGORIES = [
  {
    label: "Proteins", icon: <Beef className="w-4 h-4" />, color: "#c0392b", bg: "#fdf0ee",
    image: "https://images.unsplash.com/photo-1577303935007-0d306ee638cf?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Chicken", emoji: "🍗", color: "#e67e22" },
      { name: "Salmon", emoji: "🐟", color: "#e74c3c" },
      { name: "Beef", emoji: "🥩", color: "#c0392b" },
      { name: "Shrimp", emoji: "🦐", color: "#e84c4c" },
      { name: "Tofu", emoji: "🟡", color: "#f39c12" },
      { name: "Eggs", emoji: "🥚", color: "#e0a800" },
      { name: "Lentils", emoji: "🫘", color: "#a0522d" },
      { name: "Chickpeas", emoji: "🟤", color: "#cd853f" },
      { name: "Paneer", emoji: "🧀", color: "#f5a623" },
      { name: "Tuna", emoji: "🐠", color: "#3498db" },
      { name: "Turkey", emoji: "🦃", color: "#795548" },
      { name: "Lamb", emoji: "🐑", color: "#8d6e63" },
    ],
  },
  {
    label: "Vegetables", icon: <Leaf className="w-4 h-4" />, color: "#1e8449", bg: "#edfaf1",
    image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Spinach", emoji: "🥬", color: "#2ecc71" },
      { name: "Tomato", emoji: "🍅", color: "#e74c3c" },
      { name: "Onion", emoji: "🧅", color: "#9b59b6" },
      { name: "Garlic", emoji: "🧄", color: "#f39c12" },
      { name: "Bell Pepper", emoji: "🫑", color: "#27ae60" },
      { name: "Broccoli", emoji: "🥦", color: "#1e8449" },
      { name: "Carrot", emoji: "🥕", color: "#e67e22" },
      { name: "Zucchini", emoji: "🥒", color: "#58d68d" },
      { name: "Mushroom", emoji: "🍄", color: "#935116" },
      { name: "Eggplant", emoji: "🍆", color: "#7d3c98" },
      { name: "Corn", emoji: "🌽", color: "#d4ac0d" },
      { name: "Cauliflower", emoji: "🤍", color: "#aab7b8" },
      { name: "Sweet Potato", emoji: "🍠", color: "#d35400" },
      { name: "Peas", emoji: "🫛", color: "#52be80" },
      { name: "Cucumber", emoji: "🥒", color: "#6ab04c" },
    ],
  },
  {
    label: "Grains", icon: <Wheat className="w-4 h-4" />, color: "#b7770d", bg: "#fef9ec",
    image: "https://images.unsplash.com/photo-1523294587484-bae6cc870010?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Rice", emoji: "🍚", color: "#d4a017" },
      { name: "Pasta", emoji: "🍝", color: "#e59866" },
      { name: "Quinoa", emoji: "🌾", color: "#5d9cec" },
      { name: "Bread", emoji: "🍞", color: "#ca8a04" },
      { name: "Oats", emoji: "🥣", color: "#c8a26e" },
      { name: "Noodles", emoji: "🍜", color: "#f0c27f" },
      { name: "Couscous", emoji: "🫙", color: "#d4a853" },
      { name: "Tortilla", emoji: "🫓", color: "#b7860b" },
    ],
  },
  {
    label: "Dairy", icon: <Milk className="w-4 h-4" />, color: "#2471a3", bg: "#eaf4fb",
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Milk", emoji: "🥛", color: "#5dade2" },
      { name: "Cheese", emoji: "🧀", color: "#f5cba7" },
      { name: "Butter", emoji: "🧈", color: "#f4d03f" },
      { name: "Yogurt", emoji: "🍶", color: "#d7bde2" },
      { name: "Cream", emoji: "🤍", color: "#aab7b8" },
      { name: "Feta", emoji: "🫙", color: "#85c1e9" },
    ],
  },
  {
    label: "Spices & Herbs", icon: <Salad className="w-4 h-4" />, color: "#922b21", bg: "#fdedec",
    image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Cumin", emoji: "🟤", color: "#a04000" },
      { name: "Turmeric", emoji: "🟡", color: "#d4ac0d" },
      { name: "Paprika", emoji: "🔴", color: "#cb4335" },
      { name: "Oregano", emoji: "🌿", color: "#1e8449" },
      { name: "Ginger", emoji: "🫚", color: "#d35400" },
      { name: "Coriander", emoji: "🌱", color: "#58d68d" },
      { name: "Chili Flakes", emoji: "🌶️", color: "#e74c3c" },
      { name: "Basil", emoji: "🌿", color: "#239b56" },
      { name: "Thyme", emoji: "🌱", color: "#196f3d" },
      { name: "Rosemary", emoji: "🌿", color: "#145a32" },
    ],
  },
  {
    label: "Fruits", icon: <Apple className="w-4 h-4" />, color: "#cb4335", bg: "#fef5f5",
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Lemon", emoji: "🍋", color: "#d4ac0d" },
      { name: "Lime", emoji: "🟢", color: "#27ae60" },
      { name: "Avocado", emoji: "🥑", color: "#1e8449" },
      { name: "Mango", emoji: "🥭", color: "#e67e22" },
      { name: "Tomatoes", emoji: "🍅", color: "#e74c3c" },
      { name: "Coconut", emoji: "🥥", color: "#6d4c41" },
    ],
  },
  {
    label: "Seafood", icon: <Fish className="w-4 h-4" />, color: "#1a5276", bg: "#eaf2f8",
    image: "https://images.unsplash.com/photo-1691658410974-165b3efeda2b?w=600&h=200&fit=crop&auto=format",
    items: [
      { name: "Cod", emoji: "🐟", color: "#5dade2" },
      { name: "Prawns", emoji: "🦐", color: "#e74c3c" },
      { name: "Crab", emoji: "🦀", color: "#c0392b" },
      { name: "Squid", emoji: "🦑", color: "#7d3c98" },
      { name: "Anchovies", emoji: "🐠", color: "#5d6d7e" },
    ],
  },
];

// ─── Recipes ──────────────────────────────────────────────────────────────────
const RECIPES: Record<string, Recipe> = {
  default: {
    name: "Herb-Roasted Chicken & Garlic Rice",
    tagline: "A golden, comforting weeknight classic",
    image: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?w=900&h=500&fit=crop&auto=format",
    time: "45 min", servings: 2, difficulty: "Easy", difficultyColor: "#27ae60",
    ingredients: ["2 chicken thighs", "1 cup basmati rice", "4 cloves garlic", "1 onion, diced", "2 tbsp olive oil", "1 tsp paprika", "Salt & pepper"],
    steps: [
      "Preheat oven to 200°C. Pat chicken dry and season with paprika, salt, and pepper.",
      "Sear chicken skin-down in hot oil for 4 min until deep golden. Flip, add garlic cloves.",
      "Transfer to oven. Roast 25 min until juices run clear.",
      "Sauté onion until soft, add rice, toast 1 min, add 2 cups water, simmer 18 min covered.",
      "Rest chicken 5 min, serve over garlic rice with a lemon squeeze.",
    ],
    nutrition: { calories: 520, protein: 38, carbs: 45, fat: 18, fiber: 2, sodium: 420 },
    tags: ["High Protein", "Gluten-Free", "Meal Prep"],
    accentColor: "#e67e22", gradientFrom: "#e67e22", gradientTo: "#d35400",
  },
  vegetarian: {
    name: "Spiced Lentil & Spinach Dhal",
    tagline: "Deeply nourishing, warmly spiced — 30 minutes flat",
    image: "https://images.unsplash.com/photo-1596560314766-08c0c6890024?w=900&h=500&fit=crop&auto=format",
    time: "28 min", servings: 3, difficulty: "Easy", difficultyColor: "#27ae60",
    ingredients: ["1 cup red lentils", "2 cups spinach", "1 onion", "3 garlic cloves", "1 tsp cumin", "1 tsp turmeric", "1 tsp ginger", "400ml coconut milk"],
    steps: [
      "Rinse lentils under cold water until water runs clear.",
      "Sauté onion 5 min. Add garlic, ginger, cumin, turmeric — cook 1 min until fragrant.",
      "Add lentils and coconut milk + 1 cup water. Boil then simmer 15 min.",
      "Fold in spinach, cook 2 min until wilted. Season generously.",
      "Serve with warm flatbread. Top with a drizzle of chili oil.",
    ],
    nutrition: { calories: 390, protein: 22, carbs: 52, fat: 9, fiber: 14, sodium: 280 },
    tags: ["Vegan", "High Fiber", "One Pot"],
    accentColor: "#f39c12", gradientFrom: "#f39c12", gradientTo: "#e67e22",
  },
  shrimp_pasta: {
    name: "Garlicky Shrimp & Zucchini Pasta",
    tagline: "Light, bright, and on the table in 20 minutes",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=900&h=500&fit=crop&auto=format",
    time: "20 min", servings: 2, difficulty: "Quick", difficultyColor: "#3498db",
    ingredients: ["200g shrimp, peeled", "200g linguine", "2 zucchini, sliced", "4 garlic cloves", "Chili flakes", "Lemon juice", "Parmesan to serve"],
    steps: [
      "Cook pasta in heavily salted boiling water until al dente. Reserve ½ cup pasta water.",
      "Cook shrimp 90 sec per side on high heat. Remove from pan.",
      "Sauté garlic and chili flakes 30 sec. Add zucchini, cook 3 min.",
      "Return pasta and shrimp. Add pasta water and toss to emulsify.",
      "Finish with lemon juice and freshly grated parmesan.",
    ],
    nutrition: { calories: 445, protein: 32, carbs: 58, fat: 8, fiber: 4, sodium: 510 },
    tags: ["Quick", "Seafood", "High Protein"],
    accentColor: "#e74c3c", gradientFrom: "#e74c3c", gradientTo: "#c0392b",
  },
  shakshuka: {
    name: "Shakshuka with Bell Peppers & Feta",
    tagline: "Bold tomato-spiced eggs for any meal of the day",
    image: "https://images.unsplash.com/photo-1759216282765-04bcbaf08738?w=900&h=500&fit=crop&auto=format",
    time: "30 min", servings: 2, difficulty: "Easy", difficultyColor: "#27ae60",
    ingredients: ["4 eggs", "3 tomatoes, chopped", "2 bell peppers, diced", "1 onion", "Cumin", "Paprika", "Chili flakes", "100g feta"],
    steps: [
      "Sauté onion and bell peppers for 6 min until softened and lightly charred.",
      "Add cumin, paprika, and chili flakes. Stir 30 sec until spices bloom.",
      "Add tomatoes and simmer 10 min until sauce thickens. Season well.",
      "Make 4 wells, crack one egg into each. Cover and cook 6–8 min.",
      "Crumble feta over the top and serve straight from the pan.",
    ],
    nutrition: { calories: 320, protein: 24, carbs: 18, fat: 17, fiber: 5, sodium: 620 },
    tags: ["Vegetarian", "High Protein", "One Pan"],
    accentColor: "#c0392b", gradientFrom: "#c0392b", gradientTo: "#922b21",
  },
  buddha_bowl: {
    name: "Quinoa Buddha Bowl with Roasted Veg",
    tagline: "Balanced, vibrant, infinitely nourishing",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=900&h=500&fit=crop&auto=format",
    time: "35 min", servings: 2, difficulty: "Easy", difficultyColor: "#27ae60",
    ingredients: ["1 cup quinoa", "2 cups broccoli florets", "1 cup chickpeas", "Carrot, shredded", "Yogurt", "Cumin", "Turmeric", "Lemon"],
    steps: [
      "Cook quinoa: boil, simmer 15 min covered, fluff with a fork.",
      "Toss broccoli and chickpeas with oil, cumin, turmeric. Roast at 200°C for 22 min.",
      "Mix yogurt with lemon juice, pinch of cumin and salt for dressing.",
      "Assemble: quinoa base, roasted veg and chickpeas, shredded carrot.",
      "Drizzle with lemon-yogurt dressing and scatter sesame seeds.",
    ],
    nutrition: { calories: 480, protein: 24, carbs: 72, fat: 11, fiber: 16, sodium: 310 },
    tags: ["Vegan-Adaptable", "Meal Prep", "High Fiber"],
    accentColor: "#8e44ad", gradientFrom: "#8e44ad", gradientTo: "#6c3483",
  },
  beef_stir: {
    name: "Ginger Beef & Mushroom Stir-Fry",
    tagline: "Sizzling, savory, ready in under 25 minutes",
    image: "https://images.unsplash.com/photo-1601226809816-b8c32440158a?w=900&h=500&fit=crop&auto=format",
    time: "25 min", servings: 2, difficulty: "Medium", difficultyColor: "#e67e22",
    ingredients: ["300g beef strips", "200g mushrooms, sliced", "2 tbsp soy sauce", "1 tbsp ginger", "3 garlic cloves", "1 tsp sesame oil", "Spring onions", "Rice or noodles"],
    steps: [
      "Toss beef with soy sauce and cornstarch, marinate 10 min.",
      "Heat wok until smoking. Sear beef in batches 1–2 min each side. Remove.",
      "Add garlic and ginger, stir 30 sec. Add mushrooms, cook 3 min until golden.",
      "Return beef. Add soy sauce, sesame oil, splash of water. Toss 1 min.",
      "Serve over steamed rice or noodles. Garnish with spring onions.",
    ],
    nutrition: { calories: 490, protein: 40, carbs: 28, fat: 22, fiber: 3, sodium: 780 },
    tags: ["High Protein", "Quick", "Asian-Inspired"],
    accentColor: "#d35400", gradientFrom: "#d35400", gradientTo: "#a04000",
  },
  salmon_bowl: {
    name: "Miso-Glazed Salmon Rice Bowl",
    tagline: "Restaurant-quality umami depth at home",
    image: "https://images.unsplash.com/photo-1668665771757-4d42737d295a?w=900&h=500&fit=crop&auto=format",
    time: "30 min", servings: 2, difficulty: "Medium", difficultyColor: "#e67e22",
    ingredients: ["2 salmon fillets", "1 cup short-grain rice", "2 tbsp miso paste", "1 tbsp honey", "Soy sauce", "Cucumber", "Avocado", "Sesame seeds"],
    steps: [
      "Cook rice per package. Mix miso, honey, and soy sauce into a glaze.",
      "Pat salmon dry. Brush generously with miso glaze on flesh side.",
      "Cook skin-side up in hot pan 3 min. Flip, cook 3 more min.",
      "Slice cucumber, fan avocado. Arrange rice in bowls.",
      "Place salmon on rice. Add veg. Drizzle remaining glaze and scatter sesame seeds.",
    ],
    nutrition: { calories: 560, protein: 42, carbs: 48, fat: 20, fiber: 5, sodium: 590 },
    tags: ["Omega-3 Rich", "Balanced", "Japanese-Inspired"],
    accentColor: "#1a5276", gradientFrom: "#2980b9", gradientTo: "#1a5276",
  },
  avocado_toast: {
    name: "Smashed Avocado & Poached Egg Toast",
    tagline: "The perfect morning centerpiece, elevated",
    image: "https://images.unsplash.com/photo-1606258868842-79eb9eff76af?w=900&h=500&fit=crop&auto=format",
    time: "15 min", servings: 1, difficulty: "Quick", difficultyColor: "#3498db",
    ingredients: ["2 sourdough slices", "1 ripe avocado", "2 eggs", "Lemon juice", "Chili flakes", "Salt & pepper", "Feta (optional)"],
    steps: [
      "Toast bread until deeply golden and crisp.",
      "Scoop avocado into a bowl. Add lemon juice, salt, and mash roughly.",
      "Bring water to a gentle simmer. Add vinegar. Crack eggs into small cups.",
      "Swirl water, gently slide eggs in. Poach 3 min for runny yolks.",
      "Spread avocado on toast. Top with poached egg, chili flakes, and feta.",
    ],
    nutrition: { calories: 380, protein: 18, carbs: 32, fat: 22, fiber: 9, sodium: 340 },
    tags: ["Vegetarian", "Quick Breakfast", "Healthy Fats"],
    accentColor: "#27ae60", gradientFrom: "#27ae60", gradientTo: "#1e8449",
  },
};

function pickRecipe(ingredients: string[]): Recipe {
  if (ingredients.length === 0) return RECIPES.default;

  const hasMeat = ingredients.some(i => ["Chicken", "Beef", "Turkey", "Lamb"].includes(i));
  const hasSeafood = ingredients.some(i => ["Salmon", "Shrimp", "Tuna", "Cod", "Prawns", "Crab", "Squid", "Anchovies"].includes(i));
  const isVegetarian = !hasMeat && !hasSeafood;
  const isVegan = isVegetarian && !ingredients.some(i => ["Eggs", "Milk", "Cheese", "Butter", "Yogurt", "Cream", "Feta", "Paneer"].includes(i));

  const proteins = ingredients.filter(i => CATEGORIES[0].items.some(catI => catI.name === i) || CATEGORIES[6].items.some(catI => catI.name === i));
  const veg = ingredients.filter(i => CATEGORIES[1].items.some(catI => catI.name === i) || CATEGORIES[5].items.some(catI => catI.name === i));
  const carbs = ingredients.filter(i => CATEGORIES[2].items.some(catI => catI.name === i));
  const spices = ingredients.filter(i => CATEGORIES[4].items.some(catI => catI.name === i));

  const mainProtein = proteins.length > 0 ? proteins[0] : (veg.length > 0 ? veg[0] : ingredients[0]);
  const mainVeg = veg.length > 0 ? (proteins.length > 0 ? veg[0] : (veg.length > 1 ? veg[1] : "")) : "";
  const mainCarb = carbs.length > 0 ? carbs[0] : "";

  let title = "";
  if (mainProtein && mainVeg && mainCarb) {
    title = `Roasted ${mainProtein} & ${mainVeg} over ${mainCarb}`;
  } else if (mainProtein && mainVeg) {
    title = `Pan-Seared ${mainProtein} with ${mainVeg}`;
  } else if (mainProtein && mainCarb) {
    title = `Hearty ${mainProtein} & ${mainCarb} Bowl`;
  } else if (veg.length > 1) {
    title = `Fresh ${veg[0]} & ${veg[1]} Medley`;
  } else {
    title = `Custom ${ingredients[0]} Creation`;
  }

  const tags = [];
  if (isVegan) tags.push("Vegan");
  else if (isVegetarian) tags.push("Vegetarian");
  else if (hasSeafood) tags.push("Pescatarian");
  
  if (ingredients.length <= 4) tags.push("Quick & Easy");
  if (carbs.length === 0) tags.push("Low Carb");
  tags.push("Custom Generated");

  const steps = [];
  if (ingredients.length > 0) {
    steps.push(`Gather and prepare your ingredients: ${ingredients.join(", ")}.`);
  }
  if (proteins.length > 0) {
    steps.push(`Heat oil in a pan over medium-high heat. Add the ${proteins.join(" and ")} and sear until golden and cooked through.`);
  }
  if (veg.length > 0) {
    steps.push(`Add the ${veg.join(", ")} to the pan. Sauté for 5-7 minutes until tender-crisp.`);
  }
  if (carbs.length > 0) {
    steps.push(`Meanwhile, prepare the ${carbs.join(" and ")} according to package instructions.`);
  }
  if (spices.length > 0) {
    steps.push(`Season everything generously with ${spices.join(", ")} and toss to coat evenly.`);
  } else {
    steps.push(`Season with salt, pepper, and a drizzle of olive oil.`);
  }
  steps.push(`Plate the dish beautifully and serve hot. Enjoy your custom meal!`);

  const calories = (proteins.length * 150) + (carbs.length * 200) + (veg.length * 30) + 100;
  const proteinVal = (proteins.length * 25) + (isVegetarian ? 10 : 0);
  const carbsVal = (carbs.length * 45) + (veg.length * 5);
  const fat = (proteins.length * 8) + 12;

  let image = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&h=500&fit=crop";
  let accentColor = "#e67e22";
  let gradientFrom = "#e67e22";
  let gradientTo = "#d35400";

  if (isVegan || isVegetarian) {
    image = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&h=500&fit=crop";
    accentColor = "#27ae60";
    gradientFrom = "#27ae60";
    gradientTo = "#1e8449";
  } else if (hasSeafood) {
    image = "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=900&h=500&fit=crop";
    accentColor = "#3498db";
    gradientFrom = "#3498db";
    gradientTo = "#2980b9";
  } else if (hasMeat) {
    image = "https://images.unsplash.com/photo-1601226809816-b8c32440158a?w=900&h=500&fit=crop";
    accentColor = "#c0392b";
    gradientFrom = "#c0392b";
    gradientTo = "#922b21";
  }

  return {
    name: title,
    tagline: `A perfectly customized dish using your ${ingredients.length} selected items`,
    image: image,
    time: "20 min",
    servings: 2,
    difficulty: ingredients.length > 5 ? "Medium" : "Easy",
    difficultyColor: ingredients.length > 5 ? "#e67e22" : "#27ae60",
    ingredients: ingredients.map(i => `1 portion of ${i}`),
    steps: steps,
    nutrition: { calories, protein: proteinVal, carbs: carbsVal, fat, fiber: veg.length * 3 + 2, sodium: 450 },
    tags: tags,
    accentColor,
    gradientFrom,
    gradientTo,
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const NutrientBar = ({ label, value, unit, max, color, delay = 0 }: {
  label: string; value: number; unit: string; max: number; color: string; delay?: number;
}) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-baseline">
      <span className="text-xs font-semibold uppercase tracking-widest" style={{ fontFamily: "'DM Mono', monospace", color: "#999" }}>{label}</span>
      <span className="text-sm font-black" style={{ fontFamily: "'DM Mono', monospace", color }}>{value}{unit}</span>
    </div>
    <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.08)" }}>
      <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
        initial={{ width: 0 }} animate={{ width: `${Math.min((value / max) * 100, 100)}%` }}
        transition={{ duration: 1.1, delay: 0.4 + delay, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  </div>
);

// Floating emoji particles for the generate animation
const FloatingParticle = ({ emoji, delay }: { emoji: string; delay: number }) => (
  <motion.div
    className="absolute text-3xl pointer-events-none select-none"
    style={{ left: `${10 + Math.random() * 80}%`, top: `${20 + Math.random() * 60}%` }}
    initial={{ opacity: 0, scale: 0, y: 0 }}
    animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.4, 1, 0.5], y: -120, rotate: Math.random() * 60 - 30 }}
    transition={{ duration: 1.8, delay, ease: "easeOut" }}
  >
    {emoji}
  </motion.div>
);

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [selected, setSelected] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [generating, setGenerating] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("Proteins");
  const [particles, setParticles] = useState<{ emoji: string; delay: number }[]>([]);
  const [pulse, setPulse] = useState(false);

  const toggle = (name: string) => {
    setSelected(p => p.includes(name) ? p.filter(i => i !== name) : [...p, name]);
    setPulse(true);
    setTimeout(() => setPulse(false), 300);
  };

  const generate = async () => {
    if (selected.length === 0) return;
    // spawn particles from selected ingredient emojis
    const allItems = CATEGORIES.flatMap(c => c.items);
    const emojis = selected.map(s => allItems.find(i => i.name === s)?.emoji ?? "✨");
    setParticles(emojis.slice(0, 8).map((emoji, i) => ({ emoji, delay: i * 0.12 })));
    setGenerating(true);
    setRecipe(null);
    await new Promise(r => setTimeout(r, 1800));
    setRecipe(pickRecipe(selected));
    setGenerating(false);
    setActiveStep(null);
    setTimeout(() => setParticles([]), 2200);
  };

  const reset = () => { setRecipe(null); setSelected([]); };

  const currentCat = CATEGORIES.find(c => c.label === activeCategory)!;
  const totalSelected = selected.length;

  return (
    <div className="min-h-screen" style={{ background: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Animated hero banner ── */}
      <div className="relative overflow-hidden" style={{ minHeight: 300 }}>
        {/* Background image with parallax feel */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518843875459-f738682238a6?w=1600&h=500&fit=crop&auto=format"
            alt="colorful vegetables"
            className="w-full h-full object-cover"
            style={{ filter: "saturate(1.2) brightness(0.45)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(26,18,8,0.85) 0%, rgba(45,106,47,0.7) 50%, rgba(232,76,35,0.6) 100%)" }} />
        </div>

        {/* Decorative floating emoji ring */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {["🍅", "🥬", "🧄", "🍗", "🫘", "🥕", "🌶️", "🧅"].map((em, i) => (
            <motion.div key={i} className="absolute text-2xl opacity-20"
              style={{ left: `${8 + i * 12}%`, top: `${15 + (i % 3) * 25}%` }}
              animate={{ y: [0, -14, 0], rotate: [0, i % 2 === 0 ? 12 : -12, 0] }}
              transition={{ repeat: Infinity, duration: 3 + i * 0.4, ease: "easeInOut" }}>
              {em}
            </motion.div>
          ))}
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-5">
              <motion.div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ background: "linear-gradient(135deg, #e84c23, #d4a017)" }}
                animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
                <ChefHat className="w-6 h-6 text-white" />
              </motion.div>
              <span className="font-bold text-white/60 text-sm uppercase tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>
                RecipeGen
              </span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white leading-tight mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              What&apos;s in<br />
              <em style={{ color: "#fbbf24", fontStyle: "italic" }}>your kitchen?</em>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="text-white/70 text-lg max-w-lg leading-relaxed">
              Pick your ingredients below — we&apos;ll craft a real recipe with step-by-step instructions and full nutrition breakdown.
            </motion.p>
          </div>

          {/* Stacked food photos */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="hidden md:flex gap-3 flex-shrink-0">
            {[
              { src: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?w=180&h=180&fit=crop", label: "Chicken Rice" },
              { src: "https://images.unsplash.com/photo-1596560314766-08c0c6890024?w=180&h=180&fit=crop", label: "Lentil Dhal" },
              { src: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=180&h=180&fit=crop", label: "Buddha Bowl" },
            ].map(({ src, label }, i) => (
              <motion.div key={i}
                whileHover={{ y: -6, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
                style={{ marginTop: i === 1 ? 16 : 0 }}>
                <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl" style={{ background: "#333" }}>
                  <img src={src} alt={label} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{ background: "rgba(0,0,0,0.7)", color: "#fff", fontFamily: "'DM Mono', monospace" }}>
                  {label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-12">

          {/* ── LEFT: Ingredient picker ── */}
          <div>
            {/* Category tabs with images */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {CATEGORIES.map((cat, i) => {
                const isActive = activeCategory === cat.label;
                const selCount = cat.items.filter(it => selected.includes(it.name)).length;
                return (
                  <motion.button key={cat.label} onClick={() => setActiveCategory(cat.label)}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200 border-2"
                    style={{
                      background: isActive ? cat.color : "#fff",
                      color: isActive ? "#fff" : cat.color,
                      borderColor: cat.color,
                      boxShadow: isActive ? `0 6px 20px ${cat.color}55` : "none",
                    }}>
                    {cat.icon}
                    {cat.label}
                    {selCount > 0 && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full text-xs font-black flex items-center justify-center"
                        style={{ background: isActive ? "rgba(255,255,255,0.3)" : cat.color, color: isActive ? "#fff" : "#fff" }}>
                        {selCount}
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Category panel with image banner */}
            <AnimatePresence mode="wait">
              <motion.div key={activeCategory}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}
                className="rounded-3xl overflow-hidden mb-8 shadow-lg"
                style={{ border: `3px solid ${currentCat.color}33` }}>

                {/* Category banner image */}
                <div className="relative h-28 overflow-hidden" style={{ background: currentCat.color }}>
                  <img src={currentCat.image} alt={currentCat.label}
                    className="w-full h-full object-cover mix-blend-multiply opacity-70" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${currentCat.color}cc, ${currentCat.color}88)` }} />
                  <div className="absolute inset-0 flex items-center px-6 gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                      {currentCat.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {currentCat.label}
                      </h2>
                      <p className="text-white/70 text-xs" style={{ fontFamily: "'DM Mono', monospace" }}>
                        {currentCat.items.filter(i => selected.includes(i.name)).length} of {currentCat.items.length} selected
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ingredient buttons */}
                <div className="p-5" style={{ background: currentCat.bg }}>
                  <div className="flex flex-wrap gap-2.5">
                    {currentCat.items.map((item, i) => {
                      const active = selected.includes(item.name);
                      return (
                        <motion.button key={item.name}
                          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.03, type: "spring", stiffness: 400 }}
                          onClick={() => toggle(item.name)}
                          whileHover={{ y: -3, scale: 1.05 }}
                          whileTap={{ scale: 0.92 }}
                          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-bold transition-colors duration-150 border-2"
                          style={{
                            background: active ? item.color : "#fff",
                            color: active ? "#fff" : "#1a1208",
                            borderColor: active ? item.color : `${item.color}55`,
                            boxShadow: active ? `0 4px 16px ${item.color}55` : "0 2px 6px rgba(0,0,0,0.06)",
                          }}>
                          <span className="text-lg leading-none">{item.emoji}</span>
                          {item.name}
                          {active && (
                            <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </motion.span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Selected basket */}
            <AnimatePresence>
              {selected.length > 0 && (
                <motion.div key="basket"
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
                  className="rounded-3xl p-5 mb-6 overflow-hidden"
                  style={{ background: "#fff", border: "2px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <motion.div animate={{ rotate: pulse ? [0, -15, 15, 0] : 0 }} transition={{ duration: 0.3 }}>
                        <ChefHat className="w-4 h-4" style={{ color: "#e84c23" }} />
                      </motion.div>
                      <span className="text-sm font-black uppercase tracking-widest"
                        style={{ fontFamily: "'DM Mono', monospace", color: "#666" }}>
                        Your Basket — {totalSelected} item{totalSelected !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <button onClick={() => setSelected([])}
                      className="text-xs font-semibold px-3 py-1 rounded-full transition-colors"
                      style={{ background: "#fee2e2", color: "#e74c3c" }}>
                      Clear all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                      {selected.map(name => {
                        const ing = CATEGORIES.flatMap(c => c.items).find(i => i.name === name);
                        return (
                          <motion.span key={name}
                            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }} layout
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold text-white cursor-pointer"
                            style={{ background: ing?.color ?? "#888", boxShadow: `0 3px 10px ${ing?.color ?? "#888"}66` }}
                            onClick={() => toggle(name)}>
                            <span>{ing?.emoji}</span>
                            {name}
                            <X className="w-3 h-3 opacity-80" />
                          </motion.span>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Generate button */}
            <div className="relative">
              {/* Particle container */}
              <div className="absolute inset-0 pointer-events-none overflow-visible">
                <AnimatePresence>
                  {particles.map((p, i) => <FloatingParticle key={i} emoji={p.emoji} delay={p.delay} />)}
                </AnimatePresence>
              </div>

              <motion.button onClick={generate}
                disabled={selected.length === 0 || generating}
                whileHover={selected.length > 0 ? { scale: 1.02, y: -2 } : {}}
                whileTap={selected.length > 0 ? { scale: 0.97 } : {}}
                className="w-full flex items-center justify-center gap-3 py-6 rounded-3xl text-xl font-black transition-all duration-300 disabled:cursor-not-allowed overflow-hidden relative"
                style={{
                  background: selected.length > 0 && !generating
                    ? "linear-gradient(135deg, #e84c23 0%, #e67e22 50%, #d4a017 100%)"
                    : "#e5e0d8",
                  color: selected.length > 0 && !generating ? "#fff" : "#aaa",
                  boxShadow: selected.length > 0 && !generating ? "0 12px 40px rgba(232,76,35,0.45)" : "none",
                  fontFamily: "'Playfair Display', serif",
                }}>
                {/* Shimmer overlay */}
                {selected.length > 0 && !generating && (
                  <motion.div className="absolute inset-0 opacity-30"
                    style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)" }}
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1 }} />
                )}

                {generating ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}>
                      <Sparkles className="w-6 h-6" />
                    </motion.div>
                    <span>Crafting your recipe…</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    <span>Generate My Recipe</span>
                    {selected.length > 0 && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold"
                        style={{ background: "rgba(255,255,255,0.25)" }}>
                        {selected.length} ingredients
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.span>
                    )}
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* ── RIGHT: Recipe card ── */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <AnimatePresence mode="wait">

              {/* Empty state */}
              {!recipe && !generating && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-3xl overflow-hidden" style={{ background: "#fff", border: "2px dashed #d4c9b8" }}>
                  <div className="relative h-64 overflow-hidden" style={{ background: "#e8e0d4" }}>
                    <img src="https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=900&h=500&fit=crop&auto=format"
                      alt="assorted vegetables" className="w-full h-full object-cover opacity-30" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <motion.div animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
                        <ChefHat className="w-16 h-16" style={{ color: "#b7a898" }} />
                      </motion.div>
                      <p className="text-xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: "#6b5e4a" }}>
                        Your recipe appears here
                      </p>
                      <p className="text-sm" style={{ color: "#9b8e80" }}>Select ingredients and hit Generate</p>
                    </div>
                  </div>
                  {/* Teaser recipe photos */}
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ fontFamily: "'DM Mono', monospace", color: "#aaa" }}>
                      Possible recipes
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { src: "https://images.unsplash.com/photo-1679279726946-a158b8bcaa23?w=200&h=200&fit=crop", label: "Chicken Rice" },
                        { src: "https://images.unsplash.com/photo-1759216282765-04bcbaf08738?w=200&h=200&fit=crop", label: "Shakshuka" },
                        { src: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200&h=200&fit=crop", label: "Shrimp Pasta" },
                        { src: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=200&h=200&fit=crop", label: "Buddha Bowl" },
                      ].map(({ src, label }, i) => (
                        <motion.div key={i} whileHover={{ scale: 1.06, y: -3 }}
                          className="rounded-xl overflow-hidden aspect-square relative" style={{ background: "#ccc" }}>
                          <img src={src} alt={label} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-1.5">
                            <span className="text-white text-xs font-semibold leading-tight">{label}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Generating */}
              {generating && (
                <motion.div key="loading" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="rounded-3xl overflow-hidden flex flex-col items-center justify-center py-24 text-center relative"
                  style={{ background: "#fff", border: "3px solid #e84c2333", minHeight: 440 }}>
                  {/* Spinning gradient ring */}
                  <motion.div className="w-28 h-28 rounded-full flex items-center justify-center mb-8 relative"
                    style={{ background: "linear-gradient(135deg, #e84c23, #d4a017, #27ae60, #3498db)" }}
                    animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center absolute">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                        <ChefHat className="w-10 h-10" style={{ color: "#e84c23" }} />
                      </motion.div>
                    </div>
                  </motion.div>

                  <p className="text-2xl font-black mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1a1208" }}>
                    Cooking up magic…
                  </p>
                  <p className="text-sm mb-6" style={{ color: "#9b8e80" }}>
                    Combining {selected.length} ingredient{selected.length !== 1 ? "s" : ""}
                  </p>

                  {/* Animated ingredient emojis */}
                  <div className="flex gap-3 flex-wrap justify-center max-w-xs">
                    {selected.slice(0, 6).map((name, i) => {
                      const ing = CATEGORIES.flatMap(c => c.items).find(it => it.name === name);
                      return (
                        <motion.div key={name}
                          animate={{ y: [0, -12, 0], scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2, ease: "easeInOut" }}
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md"
                          style={{ background: `${ing?.color ?? "#ccc"}22`, border: `2px solid ${ing?.color ?? "#ccc"}44` }}>
                          {ing?.emoji}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Recipe result */}
              {recipe && !generating && (
                <motion.div key="recipe"
                  initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl overflow-hidden shadow-2xl"
                  style={{ border: `3px solid ${recipe.accentColor}44` }}>

                  {/* Hero image */}
                  <div className="relative h-64 overflow-hidden" style={{ background: "#1a1208" }}>
                    <motion.img src={recipe.image} alt={recipe.name}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 0.7, ease: "easeOut" }} />
                    <div className="absolute inset-0"
                      style={{ background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)` }} />

                    {/* Top row: tags + reset */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {recipe.tags.map((tag, i) => (
                          <motion.span key={tag} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + i * 0.08 }}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur-sm"
                            style={{ background: `${recipe.accentColor}dd`, color: "#fff", fontFamily: "'DM Mono', monospace" }}>
                            <Star className="w-2.5 h-2.5" />
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                      <motion.button onClick={reset} whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.5)", color: "#fff" }}>
                        <RefreshCw className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Bottom: title */}
                    <motion.div className="absolute bottom-4 left-4 right-4"
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                      <h2 className="text-2xl font-black text-white leading-tight mb-1"
                        style={{ fontFamily: "'Playfair Display', serif" }}>
                        {recipe.name}
                      </h2>
                      <p className="text-white/70 text-sm">{recipe.tagline}</p>
                    </motion.div>
                  </div>

                  {/* Colorful meta strip */}
                  <div className="grid grid-cols-3"
                    style={{ background: `linear-gradient(135deg, ${recipe.gradientFrom}, ${recipe.gradientTo})` }}>
                    {[
                      { icon: <Clock className="w-4 h-4" />, val: recipe.time, sub: "cook time" },
                      { icon: <Users className="w-4 h-4" />, val: `${recipe.servings}`, sub: "servings" },
                      { icon: <Zap className="w-4 h-4" />, val: recipe.difficulty, sub: "difficulty" },
                    ].map(({ icon, val, sub }, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + i * 0.07 }}
                        className="py-4 flex flex-col items-center gap-1 text-white"
                        style={{ borderRight: i < 2 ? "1px solid rgba(255,255,255,0.25)" : "none" }}>
                        {icon}
                        <span className="text-base font-black" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</span>
                        <span className="text-xs opacity-70 uppercase tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>{sub}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="p-6 space-y-6" style={{ background: "#fffdf8" }}>

                    {/* Nutrition callouts */}
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                      className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Calories", value: recipe.nutrition.calories, unit: "", color: recipe.accentColor },
                        { label: "Protein", value: recipe.nutrition.protein, unit: "g", color: "#27ae60" },
                        { label: "Carbs", value: recipe.nutrition.carbs, unit: "g", color: "#3498db" },
                      ].map(({ label, value, unit, color }, i) => (
                        <motion.div key={label}
                          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.35 + i * 0.08, type: "spring" }}
                          className="rounded-2xl p-4 text-center"
                          style={{ background: `${color}12`, border: `2.5px solid ${color}33` }}>
                          <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 + i * 0.08 }}
                            className="text-2xl font-black" style={{ fontFamily: "'Playfair Display', serif", color }}>
                            {value}{unit}
                          </motion.div>
                          <div className="text-xs font-bold mt-1 uppercase tracking-wide"
                            style={{ fontFamily: "'DM Mono', monospace", color: "#999" }}>
                            {label}
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>

                    {/* Nutrient bars */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
                      className="rounded-2xl p-5 space-y-4"
                      style={{ background: "#f7f3ed", border: "1.5px solid rgba(0,0,0,0.07)" }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Flame className="w-4 h-4" style={{ color: recipe.accentColor }} />
                        <span className="text-xs font-black uppercase tracking-widest"
                          style={{ fontFamily: "'DM Mono', monospace", color: "#999" }}>
                          Detailed Nutrition
                        </span>
                      </div>
                      <NutrientBar label="Fat" value={recipe.nutrition.fat} unit="g" max={40} color="#e84c23" delay={0} />
                      <NutrientBar label="Fiber" value={recipe.nutrition.fiber} unit="g" max={25} color="#27ae60" delay={0.1} />
                      <NutrientBar label="Sodium" value={recipe.nutrition.sodium} unit="mg" max={800} color="#9b59b6" delay={0.2} />
                    </motion.div>

                    {/* Ingredients */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                      <h3 className="text-xs font-black uppercase tracking-widest mb-3"
                        style={{ fontFamily: "'DM Mono', monospace", color: "#999" }}>
                        Ingredients
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {recipe.ingredients.map((ing, i) => (
                          <motion.span key={i}
                            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.52 + i * 0.05 }}
                            className="px-3 py-2 rounded-xl text-sm font-semibold"
                            style={{
                              background: `${recipe.accentColor}15`,
                              color: "#1a1208",
                              border: `1.5px solid ${recipe.accentColor}30`,
                            }}>
                            {ing}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Method steps */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
                      <h3 className="text-xs font-black uppercase tracking-widest mb-3"
                        style={{ fontFamily: "'DM Mono', monospace", color: "#999" }}>
                        Method
                      </h3>
                      <ol className="space-y-2">
                        {recipe.steps.map((step, i) => (
                          <motion.li key={i}
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.58 + i * 0.07 }}
                            onClick={() => setActiveStep(activeStep === i ? null : i)}
                            whileHover={{ x: 4 }}
                            className="flex gap-3 text-sm cursor-pointer rounded-2xl p-3 transition-all duration-200"
                            style={{
                              background: activeStep === i ? `${recipe.accentColor}15` : "transparent",
                              border: `2px solid ${activeStep === i ? recipe.accentColor + "55" : "transparent"}`,
                            }}>
                            <motion.span
                              animate={{ scale: activeStep === i ? 1.15 : 1 }}
                              className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black mt-0.5 text-white"
                              style={{
                                background: activeStep === i
                                  ? `linear-gradient(135deg, ${recipe.gradientFrom}, ${recipe.gradientTo})`
                                  : "#1a1208",
                                fontFamily: "'DM Mono', monospace",
                                boxShadow: activeStep === i ? `0 3px 12px ${recipe.accentColor}66` : "none",
                              }}>
                              {i + 1}
                            </motion.span>
                            <span className="leading-relaxed" style={{ color: "#1a1208" }}>{step}</span>
                          </motion.li>
                        ))}
                      </ol>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
