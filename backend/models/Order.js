import { ObjectId } from "mongodb";
import { getDb } from "../config/db.js";

const getCollection = () => getDb().collection("orders");

export const createOrder = async (data) => {
  data.createdAt = new Date();
  data.statusHistory = [{ status: "pending", timestamp: new Date() }];
  data.status = "pending";
  return await getCollection().insertOne(data);
};

export const getOrdersByUser = async (userId, { page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;
  const total = await getCollection().countDocuments({ userId });
  const orders = await getCollection()
    .find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))
    .toArray();
  return { orders, total, page: Number(page), totalPages: Math.ceil(total / limit) };
};

export const getAllOrders = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;
  const total = await getCollection().countDocuments();
  const orders = await getCollection()
    .find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))
    .toArray();
  return { orders, total, page: Number(page), totalPages: Math.ceil(total / limit) };
};

export const getOrderById = async (id) => {
  if (!ObjectId.isValid(id)) return null;
  return await getCollection().findOne({ _id: new ObjectId(id) });
};

export const updateOrderStatus = async (id, status) => {
  if (!ObjectId.isValid(id)) return null;
  return await getCollection().updateOne(
    { _id: new ObjectId(id) },
    {
      $set: { status, updatedAt: new Date() },
      $push: { statusHistory: { status, timestamp: new Date() } }
    }
  );
};

export const cancelOrder = async (id) => {
  return await updateOrderStatus(id, "cancelled");
};

export const checkDuplicateBkashTxn = async (txnId) => {
  if (!txnId) return false;
  const exists = await getCollection().findOne({ bkashTransactionId: txnId });
  return !!exists;
};

export const getOrderCount = async () => {
  return await getCollection().countDocuments();
};

export const getMonthlyRevenue = async () => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);

  return await getCollection().aggregate([
    {
      $match: {
        createdAt: { $gte: twelveMonthsAgo },
        status: { $in: ["delivered", "shipped", "processing"] }
      }
    },
    {
      $group: {
        _id: { 
          year: { $year: "$createdAt" }, 
          month: { $month: "$createdAt" } 
        },
        revenue: { $sum: "$totalAmount" }
      }
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } }
  ]).toArray();
};

export const getTotalRevenue = async () => {
  const result = await getCollection().aggregate([
    { $match: { status: { $in: ["delivered", "shipped", "processing"] } } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]).toArray();
  return result[0]?.total || 0;
};

export const ensureIndexes = async () => {
  const coll = getCollection();
  await coll.createIndex({ userId: 1 });
  await coll.createIndex(
    { bkashTransactionId: 1 },
    { unique: true, partialFilterExpression: { bkashTransactionId: { $exists: true, $type: "string" } } }
  );
  await coll.createIndex({ status: 1 });
};
