/**
 * Product Routes
 * Defines all product-related API endpoints
 */

const express = require('express');
const router = express.Router();
const { getProducts, getProductById } = require('../controllers/productController');

// GET /api/products - Get all products
router.get('/', getProducts);

// GET /api/products/:id - Get single product
router.get('/:id', getProductById);

// POST /api/products - Create new product
router.post('/', createProduct);

// Handle unsupported methods
router.all('*', (req, res, next) => {
  res.status(405).json({
    success: false,
    message: `Method ${req.method} not allowed for this endpoint`,
    allowedMethods: ['GET', 'POST']
  });
});

module.exports = router;
