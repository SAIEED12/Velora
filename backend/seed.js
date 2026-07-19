import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import { initAuth, getAuth } from "./config/auth.js";
import { connectDB, getDb } from "./config/db.js";

dotenv.config();

const categories = ["Bridal", "Casual", "Party", "Formal", "Summer", "Traditional"];
const sizes = ["XS", "S", "M", "L", "XL"];
const placeholderImages = [
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80",
  "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500&q=80",
  "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80",
  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80",
  "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&q=80"
];

const generateProducts = () => {
  const products = [];
  categories.forEach((cat, catIdx) => {
    for (let i = 1; i <= 4; i++) {
      const price = Math.floor(Math.random() * (8000 - 1500 + 1)) + 1500;
      products.push({
        title: `${cat} Elegance Dress ${i}`,
        description: `Experience the epitome of elegance with this premium ${cat.toLowerCase()} dress. Crafted with fine materials to ensure comfort and a stunning appearance for any occasion.`,
        price: price,
        category: cat,
        sizes: sizes,
        colors: ["Red", "Black", "Blue", "White", "Green"].sort(() => 0.5 - Math.random()).slice(0, 2),
        images: [placeholderImages[Math.floor(Math.random() * placeholderImages.length)]],
        inStock: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
  });
  return products;
};

const runSeed = async () => {
  console.log("Starting Seed Process...");
  await connectDB();
  initAuth();
  const db = getDb();

  // Drop existing collections safely
  const collections = await db.listCollections().toArray();
  const collectionNames = collections.map(c => c.name);

  for (const coll of ["products", "orders", "reviews", "carts", "favorites", "user", "session", "account"]) {
    if (collectionNames.includes(coll)) {
      await db.collection(coll).drop();
      console.log(`Dropped ${coll} collection`);
    }
  }

  // Insert Users using Better Auth (since user schema depends on it)
  // For simplicity, we directly insert them to the DB matching Better Auth schema structure
  const adminId = "admin-1234567890";
  const userId = "test-user-0987654";
  
  await db.collection("user").insertMany([
    {
      _id: adminId,
      id: adminId,
      name: "Admin User",
      email: "admin@velora.com",
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      role: "admin"
    },
    {
      _id: userId,
      id: userId,
      name: "Test User",
      email: "user@velora.com",
      emailVerified: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      role: "user"
    }
  ]);
  console.log("Seeded Admin and Test Users");

  // Insert Products
  const productsData = generateProducts();
  const productResult = await db.collection("products").insertMany(productsData);
  console.log(`Seeded ${productResult.insertedCount} Products`);

  const insertedProducts = Object.values(productResult.insertedIds);

  // Insert Reviews
  const reviews = [];
  for (let i = 0; i < 4; i++) {
    reviews.push({
      productId: String(insertedProducts[i]),
      userId: userId,
      userName: "Test User",
      rating: 5,
      comment: "Absolutely gorgeous! The fit was perfect and the material is top-notch. Highly recommend.",
      createdAt: new Date()
    });
  }
  await db.collection("reviews").insertMany(reviews);
  console.log("Seeded 4 Reviews");

  console.log("Seeding complete!");
  process.exit(0);
};

runSeed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
