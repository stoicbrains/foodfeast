export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Food {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  description: string;
  ingredients: string[];
}

export const CATEGORIES: Category[] = [
  { id: "c1", name: "Burgers", icon: "🍔" },
  { id: "c2", name: "Pizza", icon: "🍕" },
  { id: "c3", name: "Healthy", icon: "🥗" },
  { id: "c4", name: "Drinks", icon: "🥤" },
  { id: "c5", name: "Desserts", icon: "🍩" },
];

export const FOOD_ITEMS: Food[] = [
  {
    id: "f1",
    name: "Classic Cheeseburger",
    price: 240,
    rating: 4.8,
    category: "c1",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    description: "Juicy beef patty with melted cheddar, fresh lettuce, tomato, and our secret sauce on a toasted brioche bun.",
    ingredients: ["Beef Patty", "Cheddar Cheese", "Lettuce", "Tomato", "Brioche Bun", "Secret Sauce"],
  },
  {
    id: "f2",
    name: "Double Smash Burger",
    price: 320,
    rating: 4.9,
    category: "c1",
    image: "https://images.unsplash.com/photo-1594212202674-6f45efc1cba5?auto=format&fit=crop&q=80&w=800",
    description: "Two smashed beef patties cooked to perfection, double cheese, and caramelized onions.",
    ingredients: ["2x Beef Patty", "2x American Cheese", "Caramelized Onions", "Pickles"],
  },
  {
    id: "f3",
    name: "Pepperoni Passion Pizza",
    price: 450,
    rating: 4.7,
    category: "c2",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800",
    description: "Classic hand-tossed pizza loaded with crispy pepperoni and gooey mozzarella.",
    ingredients: ["Pizza Dough", "Marinara Sauce", "Mozzarella", "Pepperoni", "Oregano"],
  },
  {
    id: "f4",
    name: "Avocado Chicken Salad",
    price: 280,
    rating: 4.6,
    category: "c3",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    description: "Fresh mixed greens with grilled chicken breast, sliced avocado, cherry tomatoes, and light vinaigrette.",
    ingredients: ["Mixed Greens", "Grilled Chicken", "Avocado", "Cherry Tomatoes", "Vinaigrette"],
  },
  {
    id: "f5",
    name: "Mango Smoothie",
    price: 150,
    rating: 4.5,
    category: "c4",
    image: "https://images.unsplash.com/photo-1546894080-6abe81cb0279?auto=format&fit=crop&q=80&w=800",
    description: "Refreshing blend of ripe mangoes, yogurt, and a touch of honey.",
    ingredients: ["Alphonso Mango", "Yogurt", "Honey", "Ice"],
  },
  {
    id: "f6",
    name: "Chocolate Lava Cake",
    price: 180,
    rating: 4.9,
    category: "c5",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
    description: "Decadent chocolate cake with a gooey, molten center. Best served warm.",
    ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour"],
  },
  {
    id: "f7",
    name: "Crispy Fried Chicken Wings",
    price: 300,
    rating: 4.7,
    category: "c1",
    image: "https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?auto=format&fit=crop&q=80&w=800",
    description: "Spicy and crispy fried chicken wings served with ranch dip.",
    ingredients: ["Chicken Wings", "Spicy Batter", "Ranch Dip", "Celery"],
  },
  {
    id: "f8",
    name: "Loaded French Fries",
    price: 150,
    rating: 4.5,
    category: "c1",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&q=80&w=800",
    description: "Golden fries topped with melted cheese, jalapeños, and bacon bits.",
    ingredients: ["Potatoes", "Cheddar Cheese", "Jalapeños", "Bacon Bits"],
  }
];

export function getFoodById(id: string): Food | undefined {
  return FOOD_ITEMS.find((food) => food.id === id);
}

export function getFoodsByCategory(categoryId: string): Food[] {
  return FOOD_ITEMS.filter((food) => food.category === categoryId);
}

export function getPopularFoods(): Food[] {
  return FOOD_ITEMS.filter((food) => food.rating >= 4.8);
}

// Mock AI Recommendation logic
export function getRecommendations(cartItemIds: string[] = []): Food[] {
  if (cartItemIds.length === 0) {
    // If no context, return random high-rated items
    return [...FOOD_ITEMS].sort(() => 0.5 - Math.random()).slice(0, 4);
  }

  // Get categories of items currently in cart
  const cartCategories = cartItemIds
    .map(id => getFoodById(id)?.category)
    .filter(Boolean) as string[];

  // Find most frequent category
  const categoryFreq: Record<string, number> = {};
  cartCategories.forEach(c => categoryFreq[c] = (categoryFreq[c] || 0) + 1);
  
  const topCategory = Object.keys(categoryFreq).sort((a, b) => categoryFreq[b] - categoryFreq[a])[0];

  // Complementary mapping (e.g. Burgers -> Drinks/Fries(Burgers category))
  const complementary: Record<string, string[]> = {
    "c1": ["c4", "c1", "c5"], // Burgers -> Drinks, Sides, Desserts
    "c2": ["c4", "c3"],       // Pizza -> Drinks, Healthy(Salads)
    "c3": ["c4"],             // Healthy -> Drinks
  };

  const targetCategories = new Set([
    topCategory,
    ...(complementary[topCategory] || [])
  ]);

  // Recommend items from target categories that are NOT already in the cart
  const recommendations = FOOD_ITEMS.filter(f => 
    targetCategories.has(f.category) && !cartItemIds.includes(f.id)
  );

  // Return top 4, sorted by rating
  return recommendations.sort((a, b) => b.rating - a.rating).slice(0, 4);
}
