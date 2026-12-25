/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - HeroSection Component
 * ==============================================================================
 * Clean luxury centered hero with ambient floating golden embers, frosted glass
 * purity badges, tactile CTAs, and continuous signature brand marquee ribbon.
 * ==============================================================================
 */

import React from 'react';
import { useProducts } from '../../context/ProductContext';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onContactClick }) => {
  const { siteConfig } = useProducts();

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
        <div className="hero-content">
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

          {/* Key Purity Badges (Frosted Glass) */}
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
