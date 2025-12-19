/**
 * One — Main Application Script
 * Integrates frontend with backend APIs
 * Clean separation of UI and data logic
 */

(function() {
  'use strict';

  // ============================================
  // STATE MANAGEMENT
  // ============================================
  
  const state = {
    products: [],
    currentProduct: null,
    isLoading: false,
  };

  // ============================================
  // DOM ELEMENTS
  // ============================================
  
  const elements = {
    productsGrid: document.getElementById('productsGrid'),
    productsLoading: document.getElementById('productsLoading'),
    productsError: document.getElementById('productsError'),
    productsEmpty: document.getElementById('productsEmpty'),
    newsletterForm: document.getElementById('newsletterForm'),
    productModal: document.getElementById('productModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    modalBody: document.getElementById('modalBody'),
    navToggle: document.getElementById('navToggle'),
    navList: document.getElementById('navList'),
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  
  /**
   * Show loading state
   */
  function showLoading() {
    elements.productsLoading.style.display = 'block';
    elements.productsError.style.display = 'none';
    elements.productsEmpty.style.display = 'none';
    elements.productsGrid.style.display = 'none';
  }
  
  /**
   * Show error state
   */
  function showError(message = 'Unable to load products. Please try again later.') {
    elements.productsLoading.style.display = 'none';
    elements.productsError.style.display = 'block';
    elements.productsEmpty.style.display = 'none';
    elements.productsGrid.style.display = 'none';
    
    const errorText = elements.productsError.querySelector('.error-text');
    if (errorText) {
      errorText.textContent = message;
    }
  }
  
  /**
   * Show empty state
   */
  function showEmpty() {
    elements.productsLoading.style.display = 'none';
    elements.productsError.style.display = 'none';
    elements.productsEmpty.style.display = 'block';
    elements.productsGrid.style.display = 'none';
  }
  
  /**
   * Show products grid
   */
  function showProducts() {
    elements.productsLoading.style.display = 'none';
    elements.productsError.style.display = 'none';
    elements.productsEmpty.style.display = 'none';
    elements.productsGrid.style.display = 'grid';
  }
  
  /**
   * Show inline message
   */
  function showMessage(element, message, type = 'success') {
    // Remove existing messages
    const existingMessage = element.querySelector('.inline-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `inline-message inline-message-${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
      margin-top: var(--space-md);
      font-size: var(--font-size-body-small);
      color: ${type === 'error' ? 'var(--color-error)' : 'var(--color-gray-dark)'};
    `;
    
    element.appendChild(messageDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.remove();
      }
    }, 5000);
  }

  // ============================================
  // PRODUCT RENDERING
  // ============================================
  
  /**
   * Create product card HTML
   */
  function createProductCard(product) {
    const article = document.createElement('article');
    article.className = 'product-card slide-up';
    article.setAttribute('data-product-id', product.id);
    
    article.innerHTML = `
      <div class="product-image-wrapper">
        <img 
          src="${product.imageUrl}" 
          alt="${escapeHtml(product.name)} - ${escapeHtml(product.shortDescription)}"
          class="product-image"
          loading="lazy"
          width="600"
          height="800"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        >
        <div class="product-image-placeholder" style="display: none;" aria-hidden="true">
          ${escapeHtml(product.name)}
        </div>
        <div class="product-overlay">
          <button class="btn btn-secondary product-cta" data-product-id="${product.id}">
            View Details
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <p class="product-benefit">${escapeHtml(product.shortDescription)}</p>
        <p class="product-price">$${product.price}</p>
      </div>
    `;
    
    // Add click handler for product card
    const viewButton = article.querySelector('.product-cta');
    viewButton.addEventListener('click', (e) => {
      e.preventDefault();
      openProductModal(product.id);
    });
    
    return article;
  }
  
  /**
   * Render products grid
   */
  function renderProducts(products) {
    if (!products || products.length === 0) {
      showEmpty();
      return;
    }
    
    showProducts();
    elements.productsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
      const card = createProductCard(product);
      // Stagger animation delays
      card.style.animationDelay = `${index * 0.1}s`;
      elements.productsGrid.appendChild(card);
    });
    
    state.products = products;
  }
  
  /**
   * Escape HTML to prevent XSS
   */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ============================================
  // PRODUCT DATA FETCHING
  // ============================================
  
  /**
   * Load products from API
   */
  async function loadProducts() {
    if (state.isLoading) return;
    
    state.isLoading = true;
    showLoading();
    
    try {
      const response = await ProductsAPI.getAll();
      
      if (response.success && response.data) {
        renderProducts(response.data);
      } else {
        showError('No products available.');
      }
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('Error loading products:', error);
      }
      showError(error.message || 'Unable to load products. Please check your connection and try again.');
    } finally {
      state.isLoading = false;
    }
  }

  // ============================================
  // PRODUCT MODAL
  // ============================================
  
  /**
   * Open product detail modal
   */
  async function openProductModal(productId) {
    try {
      // Show loading state in modal
      elements.modalBody.innerHTML = '<p class="loading-text">Loading product details...</p>';
      elements.productModal.setAttribute('aria-hidden', 'false');
      elements.productModal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      
      // Fetch product details
      const productResponse = await ProductsAPI.getById(productId);
      
      if (!productResponse.success || !productResponse.data) {
        throw new Error('Product not found');
      }
      
      const product = productResponse.data;
      state.currentProduct = product;
      
      // Fetch reviews for this product
      let reviews = [];
      let averageRating = 0;
      try {
        const reviewsResponse = await ReviewsAPI.getByProduct(productId);
        if (reviewsResponse.success) {
          reviews = reviewsResponse.data || [];
          averageRating = reviewsResponse.averageRating || 0;
        }
      } catch (error) {
        // Continue without reviews - fail silently
      }
      
      // Render product details
      renderProductModal(product, reviews, averageRating);
      
    } catch (error) {
      elements.modalBody.innerHTML = `
        <div class="modal-error">
          <p>Unable to load product details. Please try again later.</p>
          <button class="btn btn-primary" onclick="closeProductModal()">Close</button>
        </div>
      `;
    }
  }
  
  /**
   * Render product modal content
   */
  function renderProductModal(product, reviews = [], averageRating = 0) {
    const starsHtml = generateStarsHtml(averageRating);
    
    elements.modalBody.innerHTML = `
      <div class="product-modal-details">
        <div class="product-modal-image">
          <img 
            src="${product.imageUrl}" 
            alt="${escapeHtml(product.name)} - ${escapeHtml(product.shortDescription)}"
            width="600"
            height="800"
            loading="lazy"
            onerror="this.style.display='none';"
          >
        </div>
        <div class="product-modal-info">
          <h2 class="product-modal-title">${escapeHtml(product.name)}</h2>
          <p class="product-modal-description">${escapeHtml(product.shortDescription)}</p>
          <p class="product-modal-price">$${product.price}</p>
          
          ${averageRating > 0 ? `
            <div class="product-modal-rating">
              <div class="rating-stars">${starsHtml}</div>
              <span class="rating-text">${averageRating.toFixed(1)} (${reviews.length} ${reviews.length === 1 ? 'review' : 'reviews'})</span>
            </div>
          ` : ''}
          
          <div class="product-modal-reviews" id="productReviews">
            <h3 class="reviews-title">Reviews</h3>
            ${reviews.length > 0 ? renderReviewsList(reviews) : '<p class="no-reviews">No reviews yet. Be the first to review!</p>'}
          </div>
          
          <div class="product-modal-review-form" id="reviewForm">
            <h3 class="review-form-title">Write a Review</h3>
            <form id="submitReviewForm">
              <div class="review-form-group">
                <label for="reviewRating">Rating</label>
                <select id="reviewRating" name="rating" required>
                  <option value="">Select rating</option>
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Fair</option>
                  <option value="1">1 - Poor</option>
                </select>
              </div>
              <div class="review-form-group">
                <label for="reviewComment">Comment</label>
                <textarea 
                  id="reviewComment" 
                  name="comment" 
                  rows="4" 
                  placeholder="Share your thoughts..."
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Submit Review</button>
            </form>
          </div>
        </div>
      </div>
    `;
    
    // Attach review form handler
    const reviewForm = document.getElementById('submitReviewForm');
    if (reviewForm) {
      reviewForm.addEventListener('submit', handleReviewSubmit);
    }
  }
  
  /**
   * Generate stars HTML
   */
  function generateStarsHtml(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        html += '<span class="star star-filled">★</span>';
      } else if (i === fullStars && hasHalfStar) {
        html += '<span class="star star-half">★</span>';
      } else {
        html += '<span class="star">★</span>';
      }
    }
    
    return html;
  }
  
  /**
   * Render reviews list
   */
  function renderReviewsList(reviews) {
    if (!reviews || reviews.length === 0) {
      return '<p class="no-reviews">No reviews yet.</p>';
    }
    
    return `
      <div class="reviews-list">
        ${reviews.map(review => `
          <div class="review-item">
            <div class="review-rating">
              ${generateStarsHtml(review.rating)}
            </div>
            <p class="review-comment">${escapeHtml(review.comment)}</p>
            <p class="review-date">${formatDate(review.createdAt)}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
  
  /**
   * Format date
   */
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }
  
  /**
   * Close product modal
   */
  function closeProductModal() {
    elements.productModal.setAttribute('aria-hidden', 'true');
    elements.productModal.style.display = 'none';
    document.body.style.overflow = '';
    state.currentProduct = null;
  }
  
  /**
   * Handle review submission
   */
  async function handleReviewSubmit(e) {
    e.preventDefault();
    
    if (!state.currentProduct) {
      return;
    }
    
    const form = e.target;
    const rating = form.querySelector('#reviewRating').value;
    const comment = form.querySelector('#reviewComment').value.trim();
    
    if (!rating || !comment) {
      showMessage(form, 'Please fill in all fields.', 'error');
      return;
    }
    
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    try {
      const response = await ReviewsAPI.create({
        productId: state.currentProduct.id,
        rating: parseInt(rating),
        comment,
      });
      
      if (response.success) {
        // Show success message
        showMessage(form, 'Thank you for your review!', 'success');
        
        // Reset form
        form.reset();
        
        // Reload product details to show new review
        setTimeout(async () => {
          await openProductModal(state.currentProduct.id);
        }, 1000);
      } else {
        throw new Error(response.message || 'Failed to submit review');
      }
    } catch (error) {
      showMessage(form, error.message || 'Unable to submit review. Please try again.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  }

  // ============================================
  // NEWSLETTER INTEGRATION
  // ============================================
  
  /**
   * Handle newsletter subscription
   */
  async function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const emailInput = form.querySelector('#email');
    const submitButton = form.querySelector('button[type="submit"]');
    const email = emailInput.value.trim();
    
    if (!email) {
      showMessage(form, 'Please enter your email address.', 'error');
      emailInput.focus();
      return;
    }
    
    // Disable form during submission
    submitButton.disabled = true;
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Subscribing...';
    
    try {
      const response = await NewsletterAPI.subscribe(email);
      
      if (response.success) {
        showMessage(form, 'Thank you for subscribing!', 'success');
        emailInput.value = '';
        form.reset();
      } else {
        throw new Error(response.message || 'Subscription failed');
      }
    } catch (error) {
      // Handle duplicate email error gracefully
      if (error.message.includes('already') || error.message.includes('duplicate')) {
        showMessage(form, 'This email is already subscribed.', 'error');
      } else {
        showMessage(form, error.message || 'Unable to subscribe. Please try again later.', 'error');
      }
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  }

  // ============================================
  // NAVIGATION HANDLING
  // ============================================
  
  /**
   * Initialize mobile navigation
   */
  function initMobileNavigation() {
    if (!elements.navToggle || !elements.navList) return;
    
    elements.navToggle.addEventListener('click', function() {
      const isActive = elements.navList.classList.contains('active');
      
      elements.navList.classList.toggle('active');
      elements.navToggle.classList.toggle('active');
      elements.navToggle.setAttribute('aria-expanded', !isActive);
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = elements.navList.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        elements.navList.classList.remove('active');
        elements.navToggle.classList.remove('active');
        elements.navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = elements.navList.contains(event.target) || elements.navToggle.contains(event.target);
      
      if (!isClickInsideNav && elements.navList.classList.contains('active')) {
        elements.navList.classList.remove('active');
        elements.navToggle.classList.remove('active');
        elements.navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  
  /**
   * Initialize smooth scrolling
   */
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#') {
          return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ============================================
  // MODAL EVENT HANDLERS
  // ============================================
  
  /**
   * Initialize modal handlers
   */
  function initModalHandlers() {
    // Close modal on overlay click
    if (elements.modalOverlay) {
      elements.modalOverlay.addEventListener('click', closeProductModal);
    }
    
    // Close modal on close button click
    if (elements.modalClose) {
      elements.modalClose.addEventListener('click', closeProductModal);
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && elements.productModal.getAttribute('aria-hidden') === 'false') {
        closeProductModal();
      }
    });
  }

  // ============================================
  // HEADER SCROLL BEHAVIOR
  // ============================================
  
  function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 50) {
        header.style.backgroundColor = 'rgba(250, 250, 248, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
      } else {
        header.style.backgroundColor = 'var(--color-off-white)';
        header.style.backdropFilter = 'none';
      }
    });
  }

  // ============================================
  // INITIALIZATION
  // ============================================
  
  /**
   * Initialize application
   */
  function init() {
    // Initialize navigation
    initMobileNavigation();
    initSmoothScrolling();
    
    // Initialize modal
    initModalHandlers();
    
    // Initialize header scroll
    initHeaderScroll();
    
    // Attach newsletter form handler
    if (elements.newsletterForm) {
      elements.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Load products on page load
    loadProducts();
  }
  
  // Make closeProductModal available globally for inline handlers
  window.closeProductModal = closeProductModal;
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
