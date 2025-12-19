/**
 * Review Routes
 * Defines all review-related API endpoints
 */

const express = require('express');
const router = express.Router();
const { createReview, getProductReviews } = require('../controllers/reviewController');

// POST /api/reviews - Create a new review
router.post('/', createReview);

// GET /api/reviews/:productId - Get reviews for a product
router.get('/:productId', getProductReviews);

module.exports = router;

