/**
 * Newsletter API Service
 * Handles newsletter subscription API calls
 */

const NewsletterAPI = {
  /**
   * Subscribe to newsletter
   * @param {string} email - Email address
   * @returns {Promise<Object>} API response
   */
  async subscribe(email) {
    try {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address');
      }
      
      const url = getApiUrl(API_CONFIG.endpoints.newsletter);
      return await apiRequest(url, {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });
    } catch (error) {
      throw error;
    }
  },
};

// Export for use in other modules
if (typeof window !== 'undefined') {
  window.NewsletterAPI = NewsletterAPI;
}

