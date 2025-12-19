/**
 * Production API Configuration
 * Override base config for production environment
 */

// Production API base URL
const PRODUCTION_API_URL = 'https://your-api-domain.com';

// Check if we're in production
const isProduction = window.location.hostname !== 'localhost' && 
                     window.location.hostname !== '127.0.0.1';

// Override API_CONFIG if in production
if (isProduction && typeof window.API_CONFIG !== 'undefined') {
  window.API_CONFIG.baseURL = PRODUCTION_API_URL;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRODUCTION_API_URL, isProduction };
}

