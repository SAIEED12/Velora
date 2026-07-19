import { ObjectId } from "mongodb";
import { getDb } from "../config/db.js";

const getCollection = () => getDb().collection("favorites");

export const addFavorite = async (userId, productId) => {
  const exists = await getCollection().findOne({ userId: String(userId), productId: String(productId) });
  if (!exists) {
    return await getCollection().insertOne({
      userId: String(userId),
      productId: String(productId),
      createdAt: new Date()
    });
  }
  return null;
};

export const removeFavorite = async (userId, productId) => {
  return await getCollection().deleteOne({ 
    userId: String(userId), 
    productId: String(productId) 
  });
};

export const getFavorites = async (userId) => {
  const favorites = await getCollection().find({ userId: String(userId) }).toArray();
  if (favorites.length === 0) return [];
  
  const productIds = favorites.map(f => new ObjectId(f.productId));
  const products = await getDb().collection("products")
    .find({ _id: { $in: productIds } })
    .toArray();
    
  return products;
};

export const isFavorite = async (userId, productId) => {
  const fav = await getCollection().findOne({ 
    userId: String(userId), 
    productId: String(productId) 
  });
  return !!fav;
};

export const ensureIndexes = async () => {
  const coll = getCollection();
  await coll.createIndex({ userId: 1, productId: 1 }, { unique: true });
};
