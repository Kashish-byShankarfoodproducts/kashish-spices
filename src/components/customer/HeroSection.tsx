/**
 * ==============================================================================
 * KASHISH MASALE - HeroSection Component
 * ==============================================================================
 * Homepage ka main grand hero banner: Royal Indian red gradient, gold badges,
 * Hindi tagline aur Call-to-action buttons.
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

  return (
    <section className="hero">
      {/* Ambient floating gold spice embers */}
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
          <h2 className="hero-subtitle hero-anim-1">{siteConfig.heroSubtitle}</h2>
          <h1 className="hero-brand hero-anim-2">{siteConfig.heroBrand}</h1>
          <p className="hero-tagline hero-anim-3">{siteConfig.tagline}</p>
          {siteConfig.taglineHindi?.trim() && (
            <p className="hero-tagline-hindi hero-anim-3">"{siteConfig.taglineHindi}"</p>
          )}

          {/* Key Badges */}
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
              <span>Explore Products</span>
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="btn btn-outline" onClick={onContactClick}>
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <i className="fa-solid fa-chevron-down"></i>
      </div>
    </section>
  );
};
