/**
 * Seed Products Script
 * Populates the database with sample cosmetic products
 * Run with: node scripts/seedProducts.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/database');

const sampleProducts = [
  {
    name: 'Essential Serum',
    shortDescription: 'Minimal ingredients. Maximum results.',
    price: 48,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Essential+Serum',
    category: 'serum',
    isFeatured: true,
  },
  {
    name: 'Daily Moisturizer',
    shortDescription: 'Clean beauty for everyday.',
    price: 42,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Daily+Moisturizer',
    category: 'moisturizer',
    isFeatured: true,
  },
  {
    name: 'Cleansing Oil',
    shortDescription: 'Gentle yet effective.',
    price: 38,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Cleansing+Oil',
    category: 'cleanser',
    isFeatured: false,
  },
  {
    name: 'Night Cream',
    shortDescription: 'Restore and renew overnight.',
    price: 52,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Night+Cream',
    category: 'moisturizer',
    isFeatured: true,
  },
  {
    name: 'Eye Treatment',
    shortDescription: 'Targeted care for delicate skin.',
    price: 45,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Eye+Treatment',
    category: 'treatment',
    isFeatured: false,
  },
  {
    name: 'Toner',
    shortDescription: 'Balance and prepare your skin.',
    price: 35,
    imageUrl: 'https://via.placeholder.com/600x800/F5F5F3/6B6B6B?text=Toner',
    category: 'skincare',
    isFeatured: false,
  },
];

const seedProducts = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${products.length} products`);

    // Display seeded products
    console.log('\nSeeded Products:');
    products.forEach((product) => {
      console.log(`- ${product.name} ($${product.price})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

// Run seed function
seedProducts();

