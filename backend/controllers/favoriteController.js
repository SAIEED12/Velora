import * as FavoriteModel from "../models/Favorite.js";

export const getFavorites = async (req, res) => {
  try {
    const favorites = await FavoriteModel.getFavorites(req.user.id);
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch favorites" });
  }
};

export const addFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: "Product ID required" });
    
    await FavoriteModel.addFavorite(req.user.id, productId);
    res.json({ message: "Added to favorites" });
  } catch (error) {
    res.status(500).json({ message: "Failed to add favorite" });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    await FavoriteModel.removeFavorite(req.user.id, req.params.productId);
    res.json({ message: "Removed from favorites" });
  } catch (error) {
    res.status(500).json({ message: "Failed to remove favorite" });
  }
};
