import { ObjectId } from "mongodb";
import { getDb } from "../config/db.js";

const getCollection = () => getDb().collection("products");

export const createProduct = async (data) => {
  data.createdAt = new Date();
  data.inStock = data.inStock !== false;
  const result = await getCollection().insertOne(data);
  return result;
};

export const getProducts = async ({ page = 1, limit = 12, search = "", category = "" }) => {
  const query = {};
  if (search) query.$text = { $search: search };
  if (category) query.category = category;
  
  const skip = (page - 1) * limit;
  const total = await getCollection().countDocuments(query);
  const products = await getCollection()
    .find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))
    .toArray();
    
  return { products, total, page: Number(page), totalPages: Math.ceil(total / limit) };
};

export const getFeaturedProducts = async () => {
  return await getCollection()
    .find({ inStock: true })
    .sort({ createdAt: -1 })
    .limit(12)
    .toArray();
};

export const getProductById = async (id) => {
  if (!ObjectId.isValid(id)) return null;
  return await getCollection().findOne({ _id: new ObjectId(id) });
};

export const updateProduct = async (id, data) => {
  if (!ObjectId.isValid(id)) return null;
  data.updatedAt = new Date();
  return await getCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );
};

export const deleteProduct = async (id) => {
  if (!ObjectId.isValid(id)) return null;
  return await getCollection().deleteOne({ _id: new ObjectId(id) });
};

export const toggleStock = async (id) => {
  if (!ObjectId.isValid(id)) return null;
  const product = await getProductById(id);
  if (!product) throw new Error("Product not found");
  return await getCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: { inStock: !product.inStock, updatedAt: new Date() } }
  );
};

export const getProductCount = async () => {
  return await getCollection().countDocuments();
};

export const ensureIndexes = async () => {
  const coll = getCollection();
  await coll.createIndex({ title: "text", description: "text" });
  await coll.createIndex({ category: 1 });
  await coll.createIndex({ inStock: 1, createdAt: -1 });
};
