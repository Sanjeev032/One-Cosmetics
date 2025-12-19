/**
 * One — Product Card Component
 * React component example using the design system
 */

import React from 'react';
import '../design-system.css';

const ProductCard = ({ 
  image, 
  badge, 
  title, 
  description, 
  price, 
  onAddToCart 
}) => {
  return (
    <div className="product-card slide-up">
      <img 
        src={image} 
        alt={title}
        className="product-card-image"
        loading="lazy"
      />
      <div className="product-card-content">
        {badge && (
          <span className="product-badge" style={{
            fontSize: 'var(--font-size-caption)',
            letterSpacing: 'var(--letter-spacing-uppercase)',
            color: 'var(--color-gray-medium)',
            marginBottom: 'var(--space-sm)',
            display: 'inline-block'
          }}>
            {badge}
          </span>
        )}
        <h3 className="product-card-title h3">{title}</h3>
        {description && (
          <p className="body-small" style={{ marginTop: 'var(--space-xs)' }}>
            {description}
          </p>
        )}
        <p className="product-card-price body-small" style={{ marginTop: 'var(--space-xs)' }}>
          ${price}
        </p>
        {onAddToCart && (
          <button 
            className="btn btn-primary"
            onClick={onAddToCart}
            style={{ marginTop: 'var(--space-md)', width: '100%' }}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;

