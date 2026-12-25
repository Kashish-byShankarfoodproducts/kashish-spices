/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - Scroll Reveal Wrapper
 * ==============================================================================
 * Lightweight IntersectionObserver-based reveal animation with directional variants.
 */

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: 'up' | 'scale' | 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  variant = 'up',
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: delayMs ? `${delayMs}ms` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
