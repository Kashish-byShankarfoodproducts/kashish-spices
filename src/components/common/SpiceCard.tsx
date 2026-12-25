/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - SpiceCard Component
 * ==============================================================================
 * Full frosted glassmorphism spice card (no hover effect) with inner frosted
 * glass details panel, glass pack chips, and multi-image interactive switcher.
 * ==============================================================================
 */

import React, { useState } from 'react';
import { MasalaProduct } from '../../types';
import { VegBadge } from './VegBadge';
import { PackagePlaceholder } from './PackagePlaceholder';
import { useProducts } from '../../context/ProductContext';

interface SpiceCardProps {
  product: MasalaProduct;
}

export const SpiceCard: React.FC<SpiceCardProps> = ({ product }) => {
  const { openProductModal } = useProducts();

  // Normalize images array (multiple images support)
  const images: string[] =
    product.images && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Lowest price calculate karein
  const lowestPrice =
    product.weights && product.weights.length > 0
      ? Math.min(...product.weights.map((w) => w.price))
      : null;

  const handleManualPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleManualNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="product-card"
      onClick={() => openProductModal(product)}
    >
      {/* 1. Top Badges Overlay */}
      {product.badge && (
        <div className={`product-badge-overlay ${product.badge.toLowerCase().includes('top') ? 'gold' : ''}`}>
          {product.badge}
        </div>
      )}

      {/* 2. Dietary Badge (Veg / Non-Veg / Both) */}
      <div className="product-diet-overlay">
        <VegBadge type={product.dietaryType} showText={false} />
      </div>

      {/* 3. Frosted Glass Image Stage */}
      <div className="product-card-top">
        {images.length > 0 ? (
          <>
            <img
              key={currentImgIndex}
              src={images[currentImgIndex]}
              alt={`${product.title} - Photo ${currentImgIndex + 1}`}
              loading="lazy"
              className="card-img-fade"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />

            {/* Multiple Photos Count Indicator */}
            {images.length > 1 && (
              <div className="card-photo-count">
                <i className="fa-regular fa-images" style={{ color: 'var(--gold)' }}></i>
                <span>{images.length}</span>
              </div>
            )}

            {/* Manual Arrows (always accessible on touch & desktop) */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handleManualPrev}
                  aria-label="Previous Photo"
                  className="card-carousel-arrow left"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <button
                  type="button"
                  onClick={handleManualNext}
                  aria-label="Next Photo"
                  className="card-carousel-arrow right"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </>
            )}

            {/* Pagination Dots */}
            {images.length > 1 && (
              <div className="card-carousel-dots">
                {images.map((_, idx) => (
                  <span
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImgIndex(idx);
                    }}
                    className={`card-dot ${idx === currentImgIndex ? 'active' : ''}`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <PackagePlaceholder
            title={product.title}
            categoryName={product.category.replace('-', ' ')}
            dietaryType={product.dietaryType}
          />
        )}
      </div>

      {/* 4. Inner Frosted Glass Details Panel */}
      <div className="product-card-body">
        <div className="card-details-glass">
          <div className="card-meta-row">
            <span className="product-category-text">
              {product.category.replace('-', ' ')}
            </span>
            {lowestPrice !== null && (
              <span className="price-indicator">From ₹{lowestPrice}</span>
            )}
          </div>

          <h3>{product.title}</h3>

          {product.hindiTitle && (
            <div className="product-hindi-name">{product.hindiTitle}</div>
          )}

          <p className="product-description-snippet">{product.description}</p>

          {/* 5. Pack Sizes */}
          <div className="product-weights-chips">
            {product.weights.map((w, idx) => (
              <span key={idx} className="weight-chip">
                {w.weight}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
