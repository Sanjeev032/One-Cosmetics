/**
 * Newsletter Controller
 * Handles newsletter subscription requests
 */

const Newsletter = require('../models/Newsletter');

/**
 * Subscribe to newsletter
 * POST /api/newsletter
 */
const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    // Check if email already exists
    const existingSubscription = await Newsletter.findOne({ email: email.toLowerCase().trim() });
    
    if (existingSubscription) {
      return res.status(409).json({
        success: false,
        message: 'Email already subscribed',
      });
    }

    // Create subscription
    const subscription = await Newsletter.create({
      email: email.toLowerCase().trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
      data: subscription,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email already subscribed',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error subscribing to newsletter',
      error: error.message,
    });
  }
};

module.exports = {
  subscribeNewsletter,
};

