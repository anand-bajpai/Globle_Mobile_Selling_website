import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import User from "../models/User.js";

dotenv.config();
connectDB();

const categories = [
  { name: "New Mobiles", slug: "new-mobiles", icon: "smartphone" },
  { name: "Refurbished Mobiles", slug: "refurbished-mobiles", icon: "smartphone" },
];

const products = [
  {
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "New Mobiles",
    description:
      "Titanium. So strong. So light. So Pro. Featuring the A17 Pro chip, a 48MP main camera, and an all-day battery life.",
    images: [],
    condition: "New",
    price: 134900,
    mrp: 144900,
    stock: 25,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 11242,
    rating: 4.8,
    numReviews: 210,
    isNewLaunch: true,
    isFeaturedDeal: false,
    specifications: {
      Display: "6.7-inch Super Retina XDR",
      Chip: "A17 Pro",
      Storage: "256GB",
      Camera: "48MP + 12MP + 12MP",
    },
  },
  {
    name: "iPhone 14",
    brand: "Apple",
    category: "New Mobiles",
    description: "128GB, Blue. A15 Bionic chip with 5-core GPU and advanced camera system.",
    images: [],
    condition: "New",
    price: 59900,
    mrp: 67900,
    stock: 40,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 2486,
    rating: 4.6,
    numReviews: 128,
    isFeaturedDeal: true,
    specifications: { Storage: "128GB", Color: "Blue", Chip: "A15 Bionic" },
  },
  {
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    category: "New Mobiles",
    description: "128GB, Green. Snapdragon 8 Gen 2 with a stunning Dynamic AMOLED display.",
    images: [],
    condition: "New",
    price: 49999,
    mrp: 60999,
    stock: 30,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 2083,
    rating: 4.5,
    numReviews: 96,
    isFeaturedDeal: true,
    specifications: { Storage: "128GB", Color: "Green", Chip: "Snapdragon 8 Gen 2" },
  },
  {
    name: "OnePlus 11R 5G",
    brand: "OnePlus",
    category: "New Mobiles",
    description: "256GB, Sonic Black. Snapdragon 8+ Gen 1 with 100W SUPERVOOC charging.",
    images: [],
    condition: "New",
    price: 39999,
    mrp: 44999,
    stock: 35,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 1667,
    rating: 4.6,
    numReviews: 88,
    isFeaturedDeal: true,
    specifications: { Storage: "256GB", Color: "Sonic Black" },
  },
  {
    name: "Xiaomi 13 Pro 5G",
    brand: "Xiaomi",
    category: "New Mobiles",
    description: "256GB, Ceramic White. Leica optics with a 1-inch sensor main camera.",
    images: [],
    condition: "New",
    price: 54999,
    mrp: 56999,
    stock: 20,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 1282,
    rating: 4.4,
    numReviews: 69,
    isFeaturedDeal: true,
    specifications: { Storage: "256GB", Color: "Ceramic White" },
  },
  {
    name: "Google Pixel 7a",
    brand: "Google",
    category: "New Mobiles",
    description: "128GB, Charcoal. Google Tensor G2 chip with an outstanding camera experience.",
    images: [],
    condition: "New",
    price: 32999,
    mrp: 35999,
    stock: 28,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 2288,
    rating: 4.6,
    numReviews: 74,
    isFeaturedDeal: true,
    specifications: { Storage: "128GB", Color: "Charcoal" },
  },
  {
    name: "realme 11 Pro+ 5G",
    brand: "realme",
    category: "New Mobiles",
    description: "256GB, Sunrise Beige. 200MP camera with fast 100W SUPERVOOC charging.",
    images: [],
    condition: "New",
    price: 27999,
    mrp: 33999,
    stock: 33,
    warranty: "1 Year Warranty",
    noCostEmiAvailable: true,
    emiStartingFrom: 1236,
    rating: 4.5,
    numReviews: 64,
    isFeaturedDeal: true,
    specifications: { Storage: "256GB", Color: "Sunrise Beige" },
  },
  {
    name: "iPhone 13 (Refurbished)",
    brand: "Apple",
    category: "Refurbished Mobiles",
    description:
      "128GB, Midnight. Certified refurbished with a new battery and 6-month warranty.",
    images: [],
    condition: "Used - Excellent",
    price: 42999,
    mrp: 55999,
    stock: 12,
    warranty: "6 Months Warranty",
    noCostEmiAvailable: false,
    rating: 4.3,
    numReviews: 41,
    specifications: { Storage: "128GB", Color: "Midnight", Grade: "Excellent" },
  },
  {
    name: "Samsung Galaxy S22 (Refurbished)",
    brand: "Samsung",
    category: "Refurbished Mobiles",
    description: "128GB, Phantom Black. Certified refurbished, thoroughly tested across 45 checkpoints.",
    images: [],
    condition: "Used - Good",
    price: 29999,
    mrp: 39999,
    stock: 15,
    warranty: "6 Months Warranty",
    noCostEmiAvailable: false,
    rating: 4.2,
    numReviews: 33,
    specifications: { Storage: "128GB", Color: "Phantom Black", Grade: "Good" },
  },
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Category.deleteMany();

    await Category.insertMany(categories);
    await Product.insertMany(products);

    const adminExists = await User.findOne({ email: "admin@globalphone.com" });
    if (!adminExists) {
      await User.create({
        name: "GlobalPhone Admin",
        email: "admin@globalphone.com",
        password: "admin123",
        role: "admin",
      });
    }

    console.log("Data imported successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    await Category.deleteMany();
    console.log("Data destroyed successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
