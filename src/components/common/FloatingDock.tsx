/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - Floating Glass Action Dock
 * ==============================================================================
 * Frosted glass floating buttons: Back-to-top + Quick Catalog / Contact + WhatsApp.
 */

import React, { useEffect, useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import { buildWhatsAppUrl } from '../../utils/links';

interface FloatingDockProps {
  currentView: 'home' | 'catalog' | 'contact' | 'admin';
  onNavigate: (view: 'home' | 'catalog' | 'contact' | 'admin') => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ currentView, onNavigate }) => {
  const { siteConfig } = useProducts();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Hello ${siteConfig.companyName}, I want to know more about ${siteConfig.shortBrand}`
  );

  return (
    <div className="floating-glass-dock" aria-label="Quick Floating Actions">
      {/* Back to Top Glass Pill */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`float-glass-btn float-top-btn ${showTop ? 'is-visible' : ''}`}
        title="Back to Top"
        aria-label="Back to Top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>

      {/* Quick Wholesale Inquiry Glass Pill (hidden on Contact page) */}
      {currentView !== 'contact' && (
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="float-glass-pill"
          title="Wholesale & Distributor Inquiry"
        >
          <i className="fa-solid fa-handshake text-gold"></i>
          <span>Bulk Inquiry</span>
        </button>
      )}

      {/* Frosted Glass WhatsApp FAB */}
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="whatsapp-float-btn"
          title="Chat on WhatsApp"
          aria-label="Order or Chat on WhatsApp"
        >
          <span className="whatsapp-glass-label">WhatsApp</span>
          <span className="whatsapp-icon-circle">
            <i className="fa-brands fa-whatsapp"></i>
          </span>
        </a>
      )}
    </div>
  );
};
