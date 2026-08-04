import { readDb, writeDb } from '../config/db.js';

export const getProducts = (req, res) => {
  try {
    const { category, search, minPrice, maxPrice } = req.query;
    const db = readDb();
    let result = db.products || [];

    if (category && category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
      );
    }

    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    return res.status(200).json({
      success: true,
      count: result.length,
      products: result
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = (req, res) => {
  try {
    const { id } = req.params;
    const db = readDb();
    const product = db.products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    return res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createProduct = (req, res) => {
  try {
    const { title, brand, category, price, originalPrice, description, image } = req.body;

    if (!title || !price || !category) {
      return res.status(400).json({ success: false, message: "Title, category, and price are required." });
    }

    const db = readDb();
    const newProduct = {
      id: `p_${Date.now()}`,
      title,
      brand: brand || 'Generic',
      category: category.toLowerCase(),
      price: Number(price),
      originalPrice: Number(originalPrice || price),
      rating: 4.5,
      ratingsCount: 1,
      reviewsCount: 0,
      discountPercentage: originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0,
      image: image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      description: description || "No description provided."
    };

    db.products.unshift(newProduct);
    writeDb(db);

    return res.status(201).json({
      success: true,
      message: "Product created successfully!",
      product: newProduct
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
