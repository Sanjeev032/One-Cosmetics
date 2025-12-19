/**
 * Newsletter Routes
 * Defines newsletter subscription endpoints
 */

const express = require('express');
const router = express.Router();
const { subscribeNewsletter } = require('../controllers/newsletterController');

// POST /api/newsletter - Subscribe to newsletter
router.post('/', subscribeNewsletter);

module.exports = router;

