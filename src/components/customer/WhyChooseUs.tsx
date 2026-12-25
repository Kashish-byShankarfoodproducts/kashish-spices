/**
 * ==============================================================================
 * KASHISH MASALE - WhyChooseUs Component
 * ==============================================================================
 * "The Kashish Promise" section: Pure spice benefits (Zero Preservatives,
 * No Artificial Colors, Farm Fresh Ingredients).
 * ==============================================================================
 */

import React from 'react';
import { Reveal } from '../common/Reveal';

export const WhyChooseUs: React.FC = () => {
  const promises = [
    {
      icon: 'fa-ban',
      title: 'Zero Preservatives',
      desc: 'We preserve the natural goodness of spices without adding any harmful chemical preservatives.',
    },
    {
      icon: 'fa-palette',
      title: 'No Artificial Colors',
      desc: 'The vibrant colors of our spices come entirely from nature—what you see is pure authenticity.',
    },
    {
      icon: 'fa-seedling',
      title: 'Farm Fresh Ingredients',
      desc: 'Sourced directly from trusted traditional farms to ensure maximum aroma and flavor.',
    },
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="subtitle">Why Kashish?</span>
            <h2>The Kashish Promise</h2>
            <div className="divider">
              <div className="divider-diamond"></div>
            </div>
          </div>
        </Reveal>

        <div className="promise-grid">
          {promises.map((item, idx) => (
            <Reveal key={idx} delayMs={idx * 90}>
              <div className="glass-surface promise-card" style={{ height: '100%' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(139, 26, 26, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px auto',
                    fontSize: '1.6rem',
                    color: 'var(--maroon)',
                    border: '1px solid rgba(212, 160, 23, 0.45)',
                  }}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.22rem',
                    color: 'var(--gray-700)',
                    marginBottom: '10px',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--gray-500)', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
