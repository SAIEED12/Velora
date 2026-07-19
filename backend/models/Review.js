import { ObjectId } from "mongodb";
import { getDb } from "../config/db.js";

const getCollection = () => getDb().collection("reviews");

export const createReview = async (data) => {
  data.createdAt = new Date();
  return await getCollection().insertOne(data);
};

export const getReviewsByProduct = async (productId) => {
  return await getCollection()
    .find({ productId: String(productId) })
    .sort({ createdAt: -1 })
    .toArray();
};

export const getFeaturedReviews = async () => {
  return await getCollection()
    .find({ rating: { $gte: 4 } })
    .sort({ createdAt: -1 })
    .limit(4)
    .toArray();
};

export const hasUserReviewed = async (productId, userId) => {
  const review = await getCollection().findOne({ 
    productId: String(productId), 
    userId: String(userId) 
  });
  return !!review;
};

export const ensureIndexes = async () => {
  const coll = getCollection();
  await coll.createIndex({ productId: 1, userId: 1 }, { unique: true });
};
