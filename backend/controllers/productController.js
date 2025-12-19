/**
 * Product Controller
 * Handles all product-related API requests
 */

const Product = require('../models/Product');

/**
 * Get all products
 * GET /api/products
 * Query params: featured (boolean), category (string)
 */
const getProducts = async (req, res) => {
  try {
    const { featured, category } = req.query;
    
    // Build query object
    const query = {};
    if (featured === 'true') {
      query.isFeatured = true;
    }
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message,
    });
  }
};

/**
 * Get single product by ID
 * GET /api/products/:id
 */
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message,
    });
  }
};

/**
 * Create a new product
 * POST /api/products
 */
const createProduct = async (req, res) => {
  try {
    const { name, shortDescription, price, imageUrl, category, isFeatured } = req.body;

    // Validate required fields
    if (!name || !shortDescription || !price || !imageUrl || !category) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, shortDescription, price, imageUrl, category',
      });
    }

    // Create new product
    const product = await Product.create({
      name,
      shortDescription,
      price,
      imageUrl,
      category,
      isFeatured: isFeatured || false,
    });

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message,
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
};

