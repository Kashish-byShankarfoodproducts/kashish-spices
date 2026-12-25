/**
 * ==============================================================================
 * KASHISH MASALE - StatsSection Component
 * ==============================================================================
 * Animated stats counter numbers (Unique Blends, Natural Ingredients,
 * Distributors, Pure Promise). Ye numbers Admin Panel se live customize
 * ho sakte hain.
 * ==============================================================================
 */

import React, { useEffect, useRef, useState } from 'react';
import { useProducts } from '../../context/ProductContext';

/**
 * Smoothly animates a number from 0 to `target` once `active` becomes true.
 */
function useCountUp(target: number, active: boolean, durationMs = 1100): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || target <= 0) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, durationMs]);

  return value;
}

export const StatsSection: React.FC = () => {
  const { siteConfig, products } = useProducts();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  // Dynamic blend count: ya toh database me available products ki count ya siteConfig
  const totalBlends = products.length > 0 ? products.length : siteConfig.statBlendsCount;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const blendsDisplay = useCountUp(totalBlends, inView);
  const naturalDisplay = useCountUp(siteConfig.statNaturalPercent, inView);
  const distributorsDisplay = useCountUp(siteConfig.statDistributors, inView);
  const promiseDisplay = useCountUp(siteConfig.statPurePromise, inView);

  return (
    <section ref={sectionRef} className="section stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-glass-card">
            <div className="stat-number">{blendsDisplay}+</div>
            <div className="stat-label">Unique Blends</div>
          </div>

          <div className="stat-glass-card">
            <div className="stat-number">{naturalDisplay}%</div>
            <div className="stat-label">Natural Ingredients</div>
          </div>

          <div className="stat-glass-card">
            <div className="stat-number">{distributorsDisplay}+</div>
            <div className="stat-label">City Distributors</div>
          </div>

          <div className="stat-glass-card">
            <div className="stat-number">{promiseDisplay}%</div>
            <div className="stat-label">Pure Promise</div>
          </div>
        </div>
      </div>
    </section>
  );
};
