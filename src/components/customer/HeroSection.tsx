/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - HeroSection Component
 * ==============================================================================
 * Luxury editorial split hero with floating live spice showcase, frosted glass
 * purity badges, and continuous signature brand marquee ribbon.
 * ==============================================================================
 */

import React from 'react';
import { useProducts } from '../../context/ProductContext';
import { PackagePlaceholder } from '../common/PackagePlaceholder';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onContactClick }) => {
  const { siteConfig, products, openProductModal } = useProducts();

  // Pick up to 3 top featured products with real images first, then featured items
  const showcaseProducts = [...products]
    .sort((a, b) => {
      const aHasImg = (a.images && a.images.length > 0) || a.imageUrl ? 1 : 0;
      const bHasImg = (b.images && b.images.length > 0) || b.imageUrl ? 1 : 0;
      if (aHasImg !== bHasImg) return bHasImg - aHasImg;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    })
    .slice(0, 3);

  const marqueeItems = [
    'Zero Preservatives',
    'Zero Colouring Agents',
    '100% Farm-Sourced Spices',
    `FSSAI Certified (${siteConfig.fssaiNumber})`,
    'Small-Batch Ground Aroma',
    `Trusted Since ${siteConfig.sinceYear}`,
  ];

  return (
    <section className="hero">
      {/* Ambient layered glow & floating golden embers */}
      <div className="hero-embers" aria-hidden="true">
        <span className="hero-ember ember-1" />
        <span className="hero-ember ember-2" />
        <span className="hero-ember ember-3" />
        <span className="hero-ember ember-4" />
        <span className="hero-ember ember-5" />
        <span className="hero-ember ember-6" />
      </div>

      <div className="container">
        <div className="hero-split">
          {/* Left Column: Editorial Brand Copy & Actions */}
          <div className="hero-content-left">
            <div className="hero-eyebrow-pill hero-anim-1">
              <span className="eyebrow-dot" />
              <span>{siteConfig.heroSubtitle}</span>
            </div>

            <h1 className="hero-brand hero-anim-2">{siteConfig.heroBrand}</h1>

            <p className="hero-sub-brand hero-anim-2">
              BY {siteConfig.companyName.toUpperCase()}
            </p>

            <p className="hero-tagline hero-anim-3">{siteConfig.tagline}</p>
            {siteConfig.taglineHindi?.trim() && (
              <p className="hero-tagline-hindi hero-anim-3">"{siteConfig.taglineHindi}"</p>
            )}

            {/* Key Purity Badges */}
            <div className="hero-badges hero-anim-4">
              <div className="hero-badge">
                <i className="fa-solid fa-leaf text-gold"></i>
                <span>Zero Preservatives</span>
              </div>
              <div className="hero-badge">
                <i className="fa-solid fa-droplet-slash text-gold"></i>
                <span>Zero Colouring Agents</span>
              </div>
              <div className="hero-badge">
                <i className="fa-solid fa-seedling text-gold"></i>
                <span>Fresh Ingredients</span>
              </div>
            </div>

            {/* Call-to-Action Buttons */}
            <div className="hero-cta hero-anim-5">
              <button className="btn btn-primary" onClick={onExploreClick}>
                <span>Explore Spice Collection</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
              <button className="btn btn-outline hero-btn-glass" onClick={onContactClick}>
                <i className="fa-solid fa-handshake"></i>
                <span>Wholesale &amp; Inquiry</span>
              </button>
            </div>
          </div>

          {/* Right Column: Floating Frosted Glass Showcase Deck */}
          <div className="hero-showcase-col hero-anim-4">
            <div className="hero-showcase-orb" aria-hidden="true" />
            <div className="hero-glass-stage">
              <div className="hero-stage-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {siteConfig.logoUrl && (
                    <img
                      src={siteConfig.logoUrl}
                      alt={siteConfig.shortBrand}
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        objectFit: 'contain',
                        background: siteConfig.logoBgColor || '#FAF8ED',
                        border: '1.5px solid var(--gold)',
                        padding: '2px',
                      }}
                    />
                  )}
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--gold-light)', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase' }}>
                      Signature Collection
                    </div>
                    <div style={{ fontSize: '0.88rem', color: '#FFFFFF', fontWeight: 600 }}>
                      {products.length || siteConfig.statBlendsCount}+ Authentic Blends
                    </div>
                  </div>
                </div>
                <span className="hero-stage-badge">100% Pure</span>
              </div>

              <div className="hero-mini-grid">
                {showcaseProducts.map((item, idx) => {
                  const thumb =
                    item.images && item.images.length > 0 ? item.images[0] : item.imageUrl;
                  const minPrice =
                    item.weights && item.weights.length > 0
                      ? Math.min(...item.weights.map((w) => w.price))
                      : null;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => openProductModal(item)}
                      className={`hero-mini-card mini-float-${idx + 1}`}
                      title={`View ${item.title}`}
                    >
                      <div className="hero-mini-thumb">
                        {thumb ? (
                          <img src={thumb} alt={item.title} />
                        ) : (
                          <PackagePlaceholder
                            title={item.title}
                            categoryName={item.category}
                            dietaryType={item.dietaryType}
                            compact={true}
                          />
                        )}
                      </div>
                      <div className="hero-mini-info">
                        <div className="hero-mini-title">{item.title}</div>
                        <div className="hero-mini-meta">
                          <span>{item.category.replace('-', ' ')}</span>
                          {minPrice !== null && <strong>From ₹{minPrice}</strong>}
                        </div>
                      </div>
                      <i className="fa-solid fa-chevron-right hero-mini-arrow"></i>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Signature Brand Marquee */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((text, idx) => (
            <span key={idx} className="hero-marquee-item">
              <i className="fa-solid fa-diamond" style={{ fontSize: '0.5rem', color: 'var(--gold)' }}></i>
              <span>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
