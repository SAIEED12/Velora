import * as ProductModel from "../models/Product.js";

export const listProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12, search = "", category = "" } = req.query;
    const result = await ProductModel.getProducts({ page, limit, search, category });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

export const getFeatured = async (req, res) => {
  try {
    const products = await ProductModel.getFeaturedProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured products" });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await ProductModel.getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch product" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const result = await ProductModel.createProduct(req.body);
    res.status(201).json({ message: "Product created", id: result.insertedId });
  } catch (error) {
    res.status(500).json({ message: "Failed to create product" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const result = await ProductModel.updateProduct(req.params.id, req.body);
    if (!result) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const result = await ProductModel.deleteProduct(req.params.id);
    if (!result) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product" });
  }
};

export const toggleStock = async (req, res) => {
  try {
    await ProductModel.toggleStock(req.params.id);
    res.json({ message: "Stock status toggled" });
  } catch (error) {
    res.status(500).json({ message: "Failed to toggle stock" });
  }
};
