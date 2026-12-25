/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - SpiceCard Component
 * ==============================================================================
 * Layered 3D glass spice card with spring perspective tilt, frosted glass glare,
 * slide-up Quick View glass dock, and multi-image interactive switcher.
 * ==============================================================================
 */

import React, { useRef, useState } from 'react';
import { MasalaProduct } from '../../types';
import { VegBadge } from './VegBadge';
import { PackagePlaceholder } from './PackagePlaceholder';
import { useProducts } from '../../context/ProductContext';

interface SpiceCardProps {
  product: MasalaProduct;
}

export const SpiceCard: React.FC<SpiceCardProps> = ({ product }) => {
  const { openProductModal } = useProducts();
  const cardRef = useRef<HTMLDivElement>(null);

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

  // Smooth 3D spring tilt & satin glass glare coordinates
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = ((px - 0.5) * 9).toFixed(2);
    const rotX = ((0.5 - py) * 8).toFixed(2);

    el.style.setProperty('--rx', `${rotX}deg`);
    el.style.setProperty('--ry', `${rotY}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--gx', '50%');
    el.style.setProperty('--gy', '20%');
  };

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
      ref={cardRef}
      className="product-card"
      onClick={() => openProductModal(product)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Frosted Satin Glass Glare Overlay */}
      <div className="card-glass-glare" aria-hidden="true" />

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

      {/* 3. Image Stage */}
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

            {/* Manual Arrows */}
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

        {/* Slide-Up Frosted Quick View Dock */}
        <div className="card-quickview-dock" aria-hidden="true">
          <span>
            <i className="fa-regular fa-eye"></i> Quick View
          </span>
          <span className="dock-packs">
            {product.weights.length} {product.weights.length === 1 ? 'Pack' : 'Packs'}{' '}
            <i className="fa-solid fa-arrow-right"></i>
          </span>
        </div>
      </div>

      {/* 4. Card Content Body */}
      <div className="product-card-body">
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
  );
};
