/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - Website Launch Curtain Intro
 * ==============================================================================
 * Instant, non-blocking luxury brand reveal (pointer-events: none) so users
 * never experience any input delay.
 */

import React, { useEffect, useState } from 'react';
import { useProducts } from '../../context/ProductContext';

export const LaunchSplash: React.FC = () => {
  const { siteConfig } = useProducts();
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'done';
    if (sessionStorage.getItem('kashish_launch_seen') === '1') return 'done';
    return 'enter';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
      try {
        sessionStorage.setItem('kashish_launch_seen', '1');
      } catch {
        /* ignore */
      }
    }, 450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 850);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`launch-splash ${phase === 'exit' ? 'is-exiting' : ''}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className="launch-splash-inner">
        <div className="launch-crest-wrap">
          <div className="launch-crest-ring" />
          <div
            className="launch-crest-core"
            style={{ background: siteConfig.logoBgColor || '#FAF8ED' }}
          >
            {siteConfig.logoUrl ? (
              <img src={siteConfig.logoUrl} alt={siteConfig.shortBrand} />
            ) : (
              <span>K</span>
            )}
          </div>
        </div>

        <div className="launch-brand-title">{siteConfig.heroBrand || 'KASHISH'}</div>
        <div className="launch-brand-sub">BY {siteConfig.companyName.toUpperCase()}</div>
        <div className="launch-gold-line" />
      </div>
    </div>
  );
};
