import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);

export const products = {
  getProducts: (params) => api.get("/products", { params }),
  getFeatured: () => api.get("/products/featured"),
  getProduct: (id) => api.get(`/products/${id}`),
  createProduct: (data) => api.post("/products", data),
  updateProduct: (id, data) => api.put(`/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  toggleStock: (id) => api.patch(`/products/${id}/stock`),
};

export const orders = {
  placeOrder: (data) => api.post("/orders", data),
  getMyOrders: () => api.get("/orders/my"),
  getOrder: (id) => api.get(`/orders/${id}`),
  getAllOrders: (params) => api.get("/orders", { params }),
  updateOrderStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  cancelOrder: (id) => api.patch(`/orders/${id}/cancel`),
};

export const reviews = {
  getProductReviews: (productId) => api.get(`/products/${productId}/reviews`),
  getFeaturedReviews: () => api.get("/reviews/featured"),
  addReview: (productId, data) => api.post(`/products/${productId}/reviews`, data),
};

export const cart = {
  getCart: () => api.get("/cart"),
  addToCart: (data) => api.post("/cart", data),
  updateCartItem: (itemId, quantity) => api.patch(`/cart/${itemId}`, { quantity }),
  removeCartItem: (itemId) => api.delete(`/cart/${itemId}`),
  mergeCart: (localCart) => api.post("/cart/merge", { cart: localCart }),
};

export const favorites = {
  getFavorites: () => api.get("/favorites"),
  addFavorite: (productId) => api.post(`/favorites/${productId}`),
  removeFavorite: (productId) => api.delete(`/favorites/${productId}`),
};

export const analytics = {
  getSummary: () => api.get("/analytics/summary"),
  getMonthlySales: () => api.get("/analytics/monthly-sales"),
};

export const upload = {
  uploadImage: (formData) => api.post("/upload", formData, { headers: { "Content-Type": "multipart/form-data" } }),
};

export const users = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  getUsers: (params) => api.get("/users", { params }),
  updateUserRole: (id, role) => api.patch(`/users/${id}/role`, { role }),
};

export const productsApi = products;
export const ordersApi = orders;
export const reviewsApi = reviews;
export const cartApi = cart;
export const favoritesApi = favorites;
export const analyticsApi = analytics;
export const uploadApi = upload;
export const usersApi = users;

export default api;
