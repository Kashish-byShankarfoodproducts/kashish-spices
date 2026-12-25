/**
 * ==============================================================================
 * KASHISH MASALE - Navbar Component
 * ==============================================================================
 * Website ka main top navigation header.
 * 
 * Features:
 * 1. Brand Logo: Kashish by Shankar Food Products
 * 2. Navigation Tabs: Home, Our Products, Contact Us
 * 3. FSSAI Certification Tag: Live government food license number display
 * 4. Theme Toggle: Sun / Moon icon (Dark / Light mode)
 * 5. Admin Panel Button: Sidha auth-based admin panel me jane ke liye
 * 6. Responsive Mobile Drawer: Chhote screens par smooth hamburger menu
 * ==============================================================================
 */

import React, { useState, useEffect } from 'react';
import { useProducts } from '../../context/ProductContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: 'home' | 'catalog' | 'contact' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { siteConfig } = useProducts();
  const { isAuthenticated } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll detection for sticky compact header & top progress line
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: 'home' | 'catalog' | 'contact' | 'admin') => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        {/* 1. Brand Logo */}
        <div
          className="brand-logo"
          onClick={() => handleNavClick('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px' }}
        >
          <div
            className="brand-emblem"
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: siteConfig.logoBgColor || '#FAF8ED',
              border: '2.5px solid var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-gold)',
              overflow: 'hidden',
              padding: '2px',
              flexShrink: 0,
            }}
          >
            {siteConfig.logoUrl ? (
              <img
                src={siteConfig.logoUrl}
                alt={siteConfig.shortBrand}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  borderRadius: '50%',
                  display: 'block',
                  transform: 'scale(1.15)',
                }}
              />
            ) : (
              <span>K</span>
            )}
          </div>
          <div className="brand-title">
            <span className="brand-name" style={{ fontSize: '1.12rem' }}>{siteConfig.shortBrand || 'Kashish'}</span>
            <span className="brand-sub" style={{ fontSize: '0.74rem' }}>BY {siteConfig.companyName}</span>
          </div>
        </div>

        {/* 2. Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <ul className="nav-links desktop-nav-links">
            <li>
              <button
                className={`nav-item ${currentView === 'home' ? 'active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentView === 'catalog' ? 'active' : ''}`}
                onClick={() => handleNavClick('catalog')}
              >
                Our Products
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${currentView === 'contact' ? 'active' : ''}`}
                onClick={() => handleNavClick('contact')}
              >
                Contact Us
              </button>
            </li>
          </ul>

          {/* FSSAI Badge */}
          <div className="fssai-pill">
            <i className="fa-solid fa-shield-halved text-gold"></i>
            <span>FSSAI: {siteConfig.fssaiNumber}</span>
          </div>

          {/* Right Action Icons (Admin Panel) */}
          <div className="nav-actions">
            {/* Admin Panel Button */}
            <button
              className="admin-pill-btn"
              onClick={() => handleNavClick('admin')}
              title="Manage spices, prices, images and website settings"
            >
              <i className="fa-solid fa-lock"></i>
              <span>{isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
            >
              <i className={mobileMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu with Frosted Glass */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-glass">
          <button
            style={{
              padding: '12px 16px',
              textAlign: 'left',
              color: 'white',
              fontSize: '1.05rem',
              fontWeight: 600,
              borderRadius: '8px',
              background: currentView === 'home' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
            onClick={() => handleNavClick('home')}
          >
            <i className="fa-solid fa-house" style={{ marginRight: '10px', color: 'var(--gold)' }}></i>
            Home
          </button>
          <button
            style={{
              padding: '12px 16px',
              textAlign: 'left',
              color: 'white',
              fontSize: '1.05rem',
              fontWeight: 600,
              borderRadius: '8px',
              background: currentView === 'catalog' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
            onClick={() => handleNavClick('catalog')}
          >
            <i className="fa-solid fa-mortar-pestle" style={{ marginRight: '10px', color: 'var(--gold)' }}></i>
            Our Products
          </button>
          <button
            style={{
              padding: '12px 16px',
              textAlign: 'left',
              color: 'white',
              fontSize: '1.05rem',
              fontWeight: 600,
              borderRadius: '8px',
              background: currentView === 'contact' ? 'rgba(255,255,255,0.1)' : 'transparent',
            }}
            onClick={() => handleNavClick('contact')}
          >
            <i className="fa-solid fa-envelope" style={{ marginRight: '10px', color: 'var(--gold)' }}></i>
            Contact Us
          </button>
          <button
            style={{
              padding: '12px 16px',
              textAlign: 'left',
              color: 'var(--gold-light)',
              fontSize: '1.05rem',
              fontWeight: 600,
              borderRadius: '8px',
              borderTop: '1px solid rgba(255,255,255,0.1)',
            }}
            onClick={() => handleNavClick('admin')}
          >
            <i className="fa-solid fa-shield-halved" style={{ marginRight: '10px' }}></i>
            {isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
          </button>
        </div>
      )}
    </header>
    </>
  );
};
