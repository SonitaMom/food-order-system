export const CATEGORIES = ["All", "Rice", "Noodle", "Fast Food", "Drink"];

export const ORDER_STATUSES = [
  "Pending",
  "Preparing",
  "Completed",
  "Cancelled",
];

export const DELIVERY_FEE = 1.0;

export const initialFoods = [
  {
    id: "F001",
    name: "Fried Rice",
    rating: 4.5,
    category: "Rice",
    price: 3.0,
    available: true,
    description:
      "Fragrant jasmine rice stir-fried with egg, scallions, and house seasoning.",
    image: "../images/fried-rice.webp",
  },
  {
    id: "F002",
    name: "Beef Noodle",
    rating:3,
    category: "Noodle",
    price: 4.0,
    available: true,
    description:
      "Tender sliced beef and chewy noodles in a savory slow-simmered broth.",
    image:
      "../images/beef-noodle.jpg",
  },
  {
    id: "F003",
    name: "Chicken Burger",
    category: "Fast Food",
    rating: 5,
    price: 3.5,
    available: true,
    description:
      "Crispy chicken fillet with crisp lettuce, tomato, and creamy sauce on a toasted bun.",
    image:
      "../images/chicken-burger.jpg",
  },
  {
    id: "F004",
    name: "Orange Juice",
    category: "Drink",
    rating: 4.3,
    price: 1.5,
    available: true,
    description: "Chilled, refreshing sweet orange juice served over ice.",
    image:
      "../images/orange-juice.jpg",
  },
  {
    id: "F005",
    name: "Pizza",
    rating: 5,
    category: "Fast Food",
    price: 7.0,
    available: false,
    description:
      "Oven-baked crust topped with rich tomato sauce, melted mozzarella, and herbs.",
    image:
      "../images/pizza.jpg",
  },

  
];
