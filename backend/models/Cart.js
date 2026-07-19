import { ObjectId } from "mongodb";
import { getDb } from "../config/db.js";
import { v4 as uuidv4 } from "uuid";

const getCollection = () => getDb().collection("carts");

export const getCart = async (identifier) => {
  const query = identifier.userId 
    ? { userId: identifier.userId } 
    : { sessionId: identifier.sessionId };
    
  let cart = await getCollection().findOne(query);
  if (!cart) {
    cart = { ...query, items: [], createdAt: new Date(), updatedAt: new Date() };
    await getCollection().insertOne(cart);
  }
  return cart;
};

export const addToCart = async (identifier, item) => {
  const query = identifier.userId 
    ? { userId: identifier.userId } 
    : { sessionId: identifier.sessionId };
    
  const cart = await getCart(identifier);
  
  const existingItemIndex = cart.items.findIndex(
    i => String(i.productId) === String(item.productId) && String(i.size) === String(item.size)
  );

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += item.quantity;
    await getCollection().updateOne(
      query,
      { $set: { [`items.${existingItemIndex}.quantity`]: cart.items[existingItemIndex].quantity, updatedAt: new Date() } }
    );
  } else {
    item.itemId = new ObjectId().toString();
    await getCollection().updateOne(
      query,
      { $push: { items: item }, $set: { updatedAt: new Date() } }
    );
  }
  
  return await getCart(identifier);
};

export const updateCartItem = async (identifier, itemId, quantity) => {
  const query = identifier.userId 
    ? { userId: identifier.userId } 
    : { sessionId: identifier.sessionId };
    
  await getCollection().updateOne(
    { ...query, "items.itemId": itemId },
    { $set: { "items.$.quantity": quantity, updatedAt: new Date() } }
  );
  return await getCart(identifier);
};

export const removeCartItem = async (identifier, itemId) => {
  const query = identifier.userId 
    ? { userId: identifier.userId } 
    : { sessionId: identifier.sessionId };
    
  await getCollection().updateOne(
    query,
    { $pull: { items: { itemId: itemId } }, $set: { updatedAt: new Date() } }
  );
  return await getCart(identifier);
};

export const clearCart = async (identifier) => {
  const query = identifier.userId 
    ? { userId: identifier.userId } 
    : { sessionId: identifier.sessionId };
    
  return await getCollection().deleteOne(query);
};

export const mergeCarts = async (sessionId, userId) => {
  if (!sessionId || !userId) return;
  
  const guestCart = await getCollection().findOne({ sessionId });
  if (!guestCart || guestCart.items.length === 0) return;
  
  const userCart = await getCart({ userId });
  
  // Merge items
  for (const item of guestCart.items) {
    const existingIndex = userCart.items.findIndex(
      i => String(i.productId) === String(item.productId) && String(i.size) === String(item.size)
    );
    
    if (existingIndex > -1) {
      userCart.items[existingIndex].quantity += item.quantity;
    } else {
      item.itemId = new ObjectId().toString();
      userCart.items.push(item);
    }
  }
  
  await getCollection().updateOne(
    { userId },
    { $set: { items: userCart.items, updatedAt: new Date() } }
  );
  
  await clearCart({ sessionId });
  return userCart;
};
