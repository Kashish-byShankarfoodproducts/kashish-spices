/**
 * ==============================================================================
 * KASHISH BY SHANKAR FOOD PRODUCTS - PackagePlaceholder Component
 * ==============================================================================
 * Category-themed spice backdrop with subtle emblem & clean typography when
 * custom package photos haven't been uploaded yet.
 * ==============================================================================
 */

import React from 'react';
import { DietaryType } from '../../types';

interface PackagePlaceholderProps {
  title: string;
  categoryName?: string;
  dietaryType?: DietaryType;
  compact?: boolean;
}

const CATEGORY_ACCENTS: Record<string, { tint: string; icon: string }> = {
  'masala blends': { tint: 'rgba(184, 92, 12, 0.52)', icon: 'fa-bowl-rice' },
  'masala-blends': { tint: 'rgba(184, 92, 12, 0.52)', icon: 'fa-bowl-rice' },
  'non veg': { tint: 'rgba(148, 22, 34, 0.58)', icon: 'fa-drumstick-bite' },
  'non-veg': { tint: 'rgba(148, 22, 34, 0.58)', icon: 'fa-drumstick-bite' },
  snacks: { tint: 'rgba(176, 114, 16, 0.52)', icon: 'fa-cookie-bite' },
  premium: { tint: 'rgba(92, 18, 42, 0.58)', icon: 'fa-crown' },
  'pure spices': { tint: 'rgba(34, 88, 52, 0.54)', icon: 'fa-seedling' },
  'pure-spices': { tint: 'rgba(34, 88, 52, 0.54)', icon: 'fa-seedling' },
  'dry ingredients': { tint: 'rgba(110, 68, 28, 0.55)', icon: 'fa-wheat-awn' },
  'dry-ingredients': { tint: 'rgba(110, 68, 28, 0.55)', icon: 'fa-wheat-awn' },
};

export const PackagePlaceholder: React.FC<PackagePlaceholderProps> = ({
  title,
  categoryName = '',
  compact = false,
}) => {
  const key = categoryName.toLowerCase().trim();
  const accent = CATEGORY_ACCENTS[key] || { tint: 'rgba(102, 24, 16, 0.55)', icon: 'fa-mortar-pestle' };

  return (
    <div
      className="placeholder-stage"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: compact ? '56px' : '220px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        background: '#1A0E08',
      }}
    >
      {/* Real Spice Default Photo */}
      <img
        src="/images/spice-default-placeholder.jpg"
        alt={title}
        loading="lazy"
        className="placeholder-spice-img"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Category Color Glaze */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 30%, ${accent.tint} 0%, rgba(16, 7, 3, 0.72) 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Floating Category Seal */}
      {!compact && (
        <div className="placeholder-seal" aria-hidden="true">
          <i className={`fa-solid ${accent.icon}`}></i>
        </div>
      )}

      {/* Clean Scrim + Masala Title */}
      {!compact && (
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            padding: '28px 14px 16px 14px',
            background:
              'linear-gradient(to top, rgba(16, 7, 3, 0.94) 0%, rgba(16, 7, 3, 0.52) 65%, transparent 100%)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              color: '#FFF3C4',
              fontSize: '1.05rem',
              fontWeight: 700,
              letterSpacing: '0.6px',
              textShadow: '0 2px 8px rgba(0,0,0,0.95)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.25,
            }}
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
};
