import { orders as seedOrders } from './mock-store';

const canUseStorage = () => typeof window !== 'undefined';

function notify(eventName) {
  if (canUseStorage()) {
    window.dispatchEvent(new Event(eventName));
  }
}

function readJSON(key, fallback) {
  if (!canUseStorage()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export const storageKeys = {
  session: 'velora-session',
  cart: 'velora-cart',
  orders: 'velora-orders',
  favorites: 'velora-favorites',
  profile: 'velora-profile',
};

export function getSession() {
  return readJSON(storageKeys.session, null);
}

export function setSession(session) {
  writeJSON(storageKeys.session, session);
  notify('velora-session-change');
}

export function clearSession() {
  if (canUseStorage()) {
    window.localStorage.removeItem(storageKeys.session);
  }
  notify('velora-session-change');
}

export function getProfile() {
  return readJSON(storageKeys.profile, {
    name: 'Amina Rahman',
    phone: '+880 1700 111 222',
    address: 'House 21, Road 7, Dhanmondi, Dhaka',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  });
}

export function setProfile(profile) {
  writeJSON(storageKeys.profile, profile);
  notify('velora-profile-change');
}

export function getCart() {
  return readJSON(storageKeys.cart, [
    {
      id: 'cart-1',
      productId: 'rose-garden-maxi',
      title: 'Rose Garden Maxi Dress',
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
      size: 'M',
      color: 'Blush',
      quantity: 1,
      unitPrice: 6800,
    },
    {
      id: 'cart-2',
      productId: 'breezy-linen-shirt-dress',
      title: 'Breezy Linen Shirt Dress',
      image:
        'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=80',
      size: 'S',
      color: 'Sand',
      quantity: 2,
      unitPrice: 4300,
    },
  ]);
}

export function setCart(items) {
  writeJSON(storageKeys.cart, items);
  notify('velora-cart-change');
}

export function addToCart(item) {
  const current = getCart();
  const match = current.find(
    (cartItem) =>
      cartItem.productId === item.productId &&
      cartItem.size === item.size &&
      cartItem.color === item.color,
  );

  const next = match
    ? current.map((cartItem) =>
        cartItem.id === match.id
          ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
          : cartItem,
      )
    : [
        ...current,
        {
          id: `cart-${Date.now()}`,
          ...item,
        },
      ];

  setCart(next);
  return next;
}

export function updateCartItem(itemId, quantity) {
  const next = getCart().map((item) =>
    item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item,
  );
  setCart(next);
  return next;
}

export function removeCartItem(itemId) {
  const next = getCart().filter((item) => item.id !== itemId);
  setCart(next);
  return next;
}

export function clearCart() {
  setCart([]);
}

export function getOrders() {
  return readJSON(storageKeys.orders, seedOrders);
}

export function setOrders(nextOrders) {
  writeJSON(storageKeys.orders, nextOrders);
  notify('velora-orders-change');
}

export function addOrder(order) {
  const next = [order, ...getOrders()];
  setOrders(next);
  return order;
}

export function getFavorites() {
  return readJSON(storageKeys.favorites, ['rose-garden-maxi', 'midnight-satin-slip']);
}

export function setFavorites(ids) {
  writeJSON(storageKeys.favorites, ids);
  notify('velora-favorites-change');
}

export function toggleFavorite(productId) {
  const current = getFavorites();
  const next = current.includes(productId)
    ? current.filter((id) => id !== productId)
    : [...current, productId];
  setFavorites(next);
  return next;
}
