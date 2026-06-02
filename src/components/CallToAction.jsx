import React from 'react';
import useReveal from '../hooks/useReveal';
import './CallToAction.css';

export default function CallToAction({ onCtaClick }) {
  const [ref, visible] = useReveal();

  return (
    <section className="cta-section" id="cta" ref={ref}>
      {/* Background radial glow */}
      <div className="cta-section__glow" />

      <div className="container cta-section__inner">
        <div className={`cta-section__content reveal ${visible ? 'visible' : ''}`}>
          <span className="section-label">The Next Step</span>
          <h2 className="cta-section__title">
            The next chapter<br />
            starts <span className="text-accent">today.</span>
          </h2>
          <p className="cta-section__sub">
            Stop waiting for the right moment. Experience the Alpha standard
            completely free — no commitment, no credit card.
          </p>

          <div className="cta-section__actions">
            <button
              className="btn btn-primary cta-section__btn"
              id="cta-section-primary"
              onClick={onCtaClick}
            >
              Claim My 1-Day VIP Pass
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <span className="cta-section__note">
              ✓ Free &nbsp; ✓ No credit card &nbsp; ✓ Limited passes per week
            </span>
          </div>
        </div>

        {/* Floating stats cards */}
        <div className={`cta-section__cards reveal reveal-delay-2 ${visible ? 'visible' : ''}`}>
          <div className="cta-mini-card">
            <span className="cta-mini-card__value">500+</span>
            <span className="cta-mini-card__label">Members Transformed</span>
          </div>
          <div className="cta-mini-card cta-mini-card--accent">
            <span className="cta-mini-card__value">4.9★</span>
            <span className="cta-mini-card__label">Google Rating</span>
          </div>
          <div className="cta-mini-card">
            <span className="cta-mini-card__value">90</span>
            <span className="cta-mini-card__label">Day Transformation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
