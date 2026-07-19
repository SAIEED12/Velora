import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

let db;
let client;

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || "mongodb://localhost:27017/velora";
    client = new MongoClient(uri);
    await client.connect();
    db = client.db();
    console.log("MongoDB Connected to velora");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export const getDb = () => db;
export const getClient = () => client;
