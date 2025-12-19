/**
 * Reviews API Service
 * Handles all review-related API calls
 */

const ReviewsAPI = {
  /**
   * Get reviews for a product
   * @param {string} productId - Product ID
   * @returns {Promise<Object>} API response with reviews array
   */
  async getByProduct(productId) {
    try {
      const url = getApiUrl(`${API_CONFIG.endpoints.reviews}/${productId}`);
      return await apiRequest(url);
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Submit a new review
   * @param {Object} reviewData - Review data (productId, rating, comment)
   * @returns {Promise<Object>} API response with created review
   */
  async create(reviewData) {
    try {
      const { productId, rating, comment } = reviewData;
      
      // Validate input
      if (!productId || !rating || !comment) {
        throw new Error('Product ID, rating, and comment are required');
      }
      
      if (rating < 1 || rating > 5) {
        throw new Error('Rating must be between 1 and 5');
      }
      
      const url = getApiUrl(API_CONFIG.endpoints.reviews);
      return await apiRequest(url, {
        method: 'POST',
        body: JSON.stringify({
          productId,
          rating: parseInt(rating),
          comment: comment.trim(),
        }),
      });
    } catch (error) {
      throw error;
    }
  },
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.ReviewsAPI = ReviewsAPI;
}

