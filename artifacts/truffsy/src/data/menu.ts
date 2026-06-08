export interface MenuItem {
  id: string;
  name: string;
  price: string;
  priceAlt?: string;
  category: string;
  description?: string;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    icon: "🥪",
    items: [
      { id: "s1", name: "Club Sandwich", price: "599", category: "Starters", description: "Premium layered club sandwich with fresh ingredients", image: "/menu-club-sandwich.png" },
      { id: "s2", name: "Flip Strips", price: "599", category: "Starters", description: "Crispy golden strips with signature dipping sauce", image: "/menu-flip-strips.png" },
      { id: "s3", name: "Quesadilla", price: "599", category: "Starters", description: "Loaded quesadilla with melted cheese and fillings", image: "/menu-quesadilla.png" },
    ]
  },
  {
    id: "pasta",
    name: "Pasta",
    icon: "🍝",
    items: [
      { id: "p1", name: "Alfredo Royal", price: "1099", category: "Pasta", description: "Rich creamy Alfredo sauce over perfectly cooked pasta", image: "/menu-alfredo-royal.png" },
      { id: "p2", name: "Truffle Alfredo", price: "1199", category: "Pasta", description: "Luxurious Alfredo elevated with premium truffle", image: "/menu-truffle-alfredo.png" },
    ]
  },
  {
    id: "samosa",
    name: "Samosa",
    icon: "🔺",
    items: [
      { id: "sm1", name: "2 Samosa Serving", price: "349", category: "Samosa", description: "Two perfectly crispy samosas with chutney", image: "/menu-2-samosa.png" },
      { id: "sm2", name: "4 Samosa Serving", price: "549", category: "Samosa", description: "Four golden samosas with signature sauces", image: "/menu-4-samosa.png" },
      { id: "sm3", name: "Samosa Box (12 + 3 Sauces)", price: "1999", category: "Samosa", description: "Party box of 12 samosas with 3 premium sauces", image: "/menu-samosa-box.png" },
    ]
  },
  {
    id: "wings",
    name: "Wings",
    icon: "🍗",
    items: [
      { id: "w1", name: "Honey Garlic Wings", price: "899", category: "Wings", description: "6 pieces — sweet honey meets bold garlic", image: "/menu-honey-garlic-wings.png" },
      { id: "w2", name: "Buffalo Wings", price: "899", category: "Wings", description: "6 pieces — classic buffalo heat and tang", image: "/menu-buffalo-wings.png" },
    ]
  },
  {
    id: "wraps",
    name: "Wraps",
    icon: "🌯",
    items: [
      { id: "wr1", name: "Chicken Garlic Wrap", price: "499", category: "Wraps", description: "Juicy chicken with roasted garlic in a soft wrap", image: "/menu-garlic-wrap.png" },
      { id: "wr2", name: "Cajun Chicken Wrap", price: "499", category: "Wraps", description: "Spiced Cajun chicken with fresh greens", image: "/menu-cajun-wrap.png" },
    ]
  },
  {
    id: "beef-burgers",
    name: "Beef Burgers",
    icon: "🍔",
    items: [
      { id: "bb1", name: "Truffle Melt", price: "999", category: "Beef Burgers", description: "Our signature beef burger with truffle sauce — the crown jewel", image: "/menu-truffle-melt.png" },
      { id: "bb2", name: "Prime Melt", price: "829", category: "Beef Burgers", description: "Premium beef patty with melted cheese blend", image: "/menu-prime-melt.png" },
      { id: "bb3", name: "Smock Melt", price: "829", category: "Beef Burgers", description: "Smoky beef patty with bold toppings", image: "/menu-smock-melt.png" },
    ]
  },
  {
    id: "chicken-burgers",
    name: "Chicken Burgers",
    icon: "🍔",
    items: [
      { id: "cb1", name: "Truffle Chick", price: "779", category: "Chicken Burgers", description: "Crispy chicken elevated with premium truffle sauce", image: "/menu-truffle-chick.png" },
      { id: "cb2", name: "Flame Chick", price: "729", category: "Chicken Burgers", description: "Flame-grilled chicken with smoky spice", image: "/menu-flame-chick.png" },
      { id: "cb3", name: "Gold Chick", price: "679", category: "Chicken Burgers", description: "Golden crispy chicken with signature seasoning", image: "/menu-gold-chick.png" },
    ]
  },
  {
    id: "fries",
    name: "Fries",
    icon: "🍟",
    items: [
      { id: "f1", name: "Prime Loaded Fries", price: "799", category: "Fries", description: "Loaded with toppings, cheese, and signature sauces", image: "/menu-prime-loaded-fries.png" },
      { id: "f2", name: "Garlic Butter Fries", price: "499", category: "Fries", description: "Tossed in rich garlic butter perfection", image: "/menu-garlic-fries.png" },
      { id: "f3", name: "Classic Fries", price: "379", category: "Fries", description: "Crispy golden classic fries done right", image: "/menu-classic-fries.png" },
    ]
  },
  {
    id: "hot-coffee",
    name: "Hot Coffee",
    icon: "☕",
    items: [
      { id: "hc1", name: "Cappuccino", price: "399", priceAlt: "549", category: "Hot Coffee", description: "Perfectly balanced espresso with velvety milk foam", image: "/menu-cappuccino.png" },
      { id: "hc2", name: "Café Latte", price: "399", priceAlt: "549", category: "Hot Coffee", description: "Smooth espresso with steamed silk milk", image: "/menu-cafe-latte.png" },
      { id: "hc3", name: "Hazelnut Latte", price: "499", priceAlt: "599", category: "Hot Coffee", description: "Rich hazelnut meets premium espresso", image: "/menu-hazelnut-latte.png" },
      { id: "hc4", name: "Caramel Latte", price: "499", priceAlt: "599", category: "Hot Coffee", description: "Sweet caramel drizzled over lush espresso", image: "/menu-caramel-latte.png" },
      { id: "hc5", name: "Vanilla Latte", price: "499", priceAlt: "599", category: "Hot Coffee", description: "Soft vanilla essence with bold espresso", image: "/menu-vanilla-latte.png" },
      { id: "hc6", name: "Irish Nut Cream", price: "499", priceAlt: "599", category: "Hot Coffee", description: "Indulgent Irish nut cream coffee experience", image: "/menu-irish-nut-cream.png" },
      { id: "hc7", name: "Hot Chocolate", price: "299", priceAlt: "349", category: "Hot Coffee", description: "Rich Belgian-style hot chocolate", image: "/menu-hot-chocolate.png" },
      { id: "hc8", name: "White Mocha", price: "349", priceAlt: "499", category: "Hot Coffee", description: "Creamy white chocolate meets espresso", image: "/menu-white-mocha.png" },
      { id: "hc9", name: "Americano", price: "299", priceAlt: "399", category: "Hot Coffee", description: "Bold and smooth black coffee classic", image: "/menu-americano.png" },
      { id: "hc10", name: "Espresso Single", price: "199", category: "Hot Coffee", description: "Pure concentrated espresso shot", image: "/menu-espresso.png" },
      { id: "hc11", name: "Espresso Double", price: "249", category: "Hot Coffee", description: "Double the intensity, double the pleasure", image: "/menu-espresso.png" },
    ]
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    icon: "🧋",
    items: [
      { id: "cc1", name: "Spanish Latte", price: "499", category: "Cold Coffee", description: "Chilled espresso with sweet condensed milk", image: "/menu-spanish-latte.png" },
      { id: "cc2", name: "Vanilla Latte (Cold)", price: "499", category: "Cold Coffee", description: "Iced vanilla espresso — silky and refreshing", image: "/menu-vanilla-latte-cold.png" },
      { id: "cc3", name: "Caramel Latte (Cold)", price: "499", category: "Cold Coffee", description: "Iced caramel espresso delight", image: "/menu-caramel-latte-cold.png" },
      { id: "cc4", name: "Hazelnut Latte (Cold)", price: "499", category: "Cold Coffee", description: "Iced hazelnut espresso — bold and nutty", image: "/menu-hazelnut-latte-cold.png" },
    ]
  },
  {
    id: "tea",
    name: "Tea",
    icon: "🫖",
    items: [
      { id: "t1", name: "Karak Tea", price: "149", category: "Tea", description: "Strong spiced milk tea — Islamabad's favorite", image: "/menu-karak-tea.png" },
      { id: "t2", name: "Creamy Tea", price: "199", category: "Tea", description: "Velvety smooth tea with rich cream", image: "/menu-creamy-tea.png" },
      { id: "t3", name: "Green Tea", price: "99", category: "Tea", description: "Refreshing premium green tea", image: "/menu-green-tea.png" },
      { id: "t4", name: "Peach Ice Tea", price: "399", category: "Tea", description: "Chilled peach-infused tea perfection", image: "/menu-peach-ice-tea.png" },
      { id: "t5", name: "Mint Margarita", price: "399", category: "Tea", description: "Cool mint refresher with a citrus twist", image: "/menu-mint-margarita.png" },
    ]
  },
  {
    id: "shakes",
    name: "Shakes",
    icon: "🥤",
    items: [
      { id: "sh1", name: "Blueberry Shake", price: "499", category: "Shakes", description: "Thick blueberry goodness in every sip", image: "/menu-blueberry-shake.png" },
      { id: "sh2", name: "Strawberry Shake", price: "499", category: "Shakes", description: "Fresh strawberry blended to perfection", image: "/menu-strawberry-shake.png" },
      { id: "sh3", name: "Vanilla Ice Cream Shake", price: "499", category: "Shakes", description: "Classic vanilla cream shake", image: "/menu-vanilla-shake.png" },
      { id: "sh4", name: "Caramel Crunch", price: "499", category: "Shakes", description: "Caramel shake with a satisfying crunch", image: "/menu-caramel-crunch.png" },
    ]
  },
  {
    id: "chillers",
    name: "Chillers",
    icon: "🧊",
    items: [
      { id: "ch1", name: "Peach Chiller", price: "399", category: "Chillers", description: "Icy cold peach refreshment", image: "/menu-peach-chiller.png" },
      { id: "ch2", name: "Blackberry Chiller", price: "399", category: "Chillers", description: "Bold blackberry in a frosty blend", image: "/menu-blackberry-chiller.png" },
      { id: "ch3", name: "Mango Chiller", price: "399", category: "Chillers", description: "Tropical mango chilled to perfection", image: "/menu-mango-chiller.png" },
    ]
  },
  {
    id: "mojitos",
    name: "Mojitos",
    icon: "🍹",
    items: [
      { id: "mj1", name: "Blueberry Mojito", price: "399", category: "Mojitos", description: "Fresh mint and blueberry — a classic remix", image: "/menu-blueberry-mojito.png" },
      { id: "mj2", name: "Passion Fruit Mojito", price: "399", category: "Mojitos", description: "Tropical passion fruit mojito refresh", image: "/menu-passion-fruit-mojito.png" },
      { id: "mj3", name: "Raspberry Mojito", price: "399", category: "Mojitos", description: "Tangy raspberry with mint and lime", image: "/menu-raspberry-mojito.png" },
    ]
  },
  {
    id: "drinks",
    name: "Drinks",
    icon: "🥫",
    items: [
      { id: "dr1", name: "Cola Can", price: "199", category: "Drinks", description: "Chilled cola in a can", image: "/menu-cola-can.png" },
      { id: "dr2", name: "Sprite Can", price: "199", category: "Drinks", description: "Refreshing sprite in a can", image: "/menu-sprite-can.png" },
      { id: "dr3", name: "Cola 500ml", price: "249", category: "Drinks", description: "Cola — the big bottle", image: "/menu-cola-500.png" },
      { id: "dr4", name: "Sprite 500ml", price: "249", category: "Drinks", description: "Sprite — the big bottle", image: "/menu-sprite-500.png" },
      { id: "dr5", name: "Water", price: "100", category: "Drinks", description: "Pure mineral water", image: "/menu-water.png" },
    ]
  },
  {
    id: "add-ons",
    name: "Add-Ons",
    icon: "➕",
    items: [
      { id: "ao1", name: "Beef Patty", price: "249", category: "Add-Ons", description: "Extra premium beef patty", image: "/menu-beef-patty.png" },
      { id: "ao2", name: "Chicken Patty", price: "199", category: "Add-Ons", description: "Extra crispy chicken patty", image: "/menu-chicken-patty.png" },
      { id: "ao3", name: "Cheese", price: "99", category: "Add-Ons", description: "Melted premium cheese", image: "/menu-cheese.png" },
      { id: "ao4", name: "Vegetables", price: "49", category: "Add-Ons", description: "Fresh premium vegetables", image: "/menu-vegetables.png" },
      { id: "ao5", name: "Sauce", price: "79", category: "Add-Ons", description: "Signature TRUFFSY sauce", image: "/menu-sauce.png" },
      { id: "ao6", name: "Truffle Sauce", price: "149", category: "Add-Ons", description: "Luxurious premium truffle sauce", image: "/menu-truffle-sauce.png" },
      { id: "ao7", name: "Truffle Oil", price: "399", category: "Add-Ons", description: "Premium black truffle oil", image: "/menu-truffle-oil.png" },
    ]
  },
];

export const featuredItems: MenuItem[] = [
  { id: "bb1", name: "Truffle Melt", price: "999", category: "Beef Burgers", description: "Our signature beef burger crowned with premium truffle sauce and aged cheese — the pinnacle of TRUFFSY craftsmanship", image: "/menu-truffle-melt.png" },
  { id: "p2", name: "Truffle Alfredo", price: "1199", category: "Pasta", description: "Silky Alfredo pasta elevated with premium black truffle — an indulgence unlike any other", image: "/menu-truffle-alfredo.png" },
  { id: "cb1", name: "Truffle Chick", price: "779", category: "Chicken Burgers", description: "Crispy golden chicken patty finished with our signature truffle sauce — premium meets perfection", image: "/menu-truffle-chick.png" },
  { id: "hc3", name: "Hazelnut Latte", price: "499", priceAlt: "599", category: "Hot Coffee", description: "Rich hazelnut aroma meets our expertly pulled espresso in perfect harmony", image: "/menu-hazelnut-latte.png" },
  { id: "f1", name: "Prime Loaded Fries", price: "799", category: "Fries", description: "Crispy fries loaded with premium toppings, cheese drizzle, and signature sauces", image: "/menu-prime-loaded-fries.png" },
  { id: "mj2", name: "Passion Fruit Mojito", price: "399", category: "Mojitos", description: "Vibrant tropical passion fruit blended with fresh mint and lime for the perfect refresh", image: "/menu-passion-fruit-mojito.png" },
];
