/**
 * Products API Service
 * Handles all product-related API calls
 */

const ProductsAPI = {
  /**
   * Get all products
   * @param {Object} filters - Optional filters (featured, category)
   * @returns {Promise<Object>} API response with products array
   */
  async getAll(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.featured) {
        params.append('featured', 'true');
      }
      if (filters.category) {
        params.append('category', filters.category);
      }
      
      const queryString = params.toString();
      const url = getApiUrl(API_CONFIG.endpoints.products + (queryString ? `?${queryString}` : ''));
      
      return await apiRequest(url);
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Get single product by ID
   * @param {string} productId - Product ID
   * @returns {Promise<Object>} API response with product data
   */
  async getById(productId) {
    try {
      const url = getApiUrl(`${API_CONFIG.endpoints.products}/${productId}`);
      return await apiRequest(url);
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Get featured products
   * @returns {Promise<Object>} API response with featured products
   */
  async getFeatured() {
    return this.getAll({ featured: true });
  },
  
  /**
   * Get products by category
   * @param {string} category - Product category
   * @returns {Promise<Object>} API response with filtered products
   */
  async getByCategory(category) {
    return this.getAll({ category });
  },
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.ProductsAPI = ProductsAPI;
}

