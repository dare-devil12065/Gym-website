import React, { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero({ onCtaClick }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (el) {
      setTimeout(() => el.classList.add('hero__title--visible'), 100);
    }
  }, []);

  return (
    <section className="hero" id="home">
      {/* Cinematic background */}
      <div className="hero__bg" />
      {/* Multi-layer overlay for text legibility */}
      <div className="hero__overlay" />
      <div className="hero__overlay hero__overlay--bottom" />

      <div className="container hero__content">
        {/* Eyebrow */}
        <span className="section-label hero__eyebrow reveal visible">
          India's Most Ambitious Fitness Brand
        </span>

        {/* Headline */}
        <h1 className="hero__title" ref={titleRef}>
          BECOME<br />
          SOMEONE<br />
          <span className="hero__title-accent">DIFFERENT.</span>
        </h1>

        {/* Sub */}
        <p className="hero__sub reveal reveal-delay-2 visible">
          Alpha Gym is not for everyone. It's for the ones who decided to stop settling.
          Join 500+ members who transformed their body, discipline, and mindset.
        </p>

        {/* CTAs */}
        <div className="hero__actions reveal reveal-delay-3 visible">
          <button className="btn btn-primary hero__cta" id="hero-cta-primary" onClick={onCtaClick}>
            Claim 1-Day VIP Pass
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <a href="#facility" className="btn btn-secondary" id="hero-cta-secondary">
            Explore the Facility
          </a>
        </div>

        {/* Trust Strip */}
        <div className="hero__trust reveal reveal-delay-4 visible">
          <div className="hero__trust-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L10 6H15L11 9L12.5 14L8 11L3.5 14L5 9L1 6H6L8 1Z" fill="#E63946"/>
            </svg>
            <span>4.9 Google Rating</span>
          </div>
          <div className="hero__trust-divider" />
          <div className="hero__trust-item">
            <span>500+ Transformations</span>
          </div>
          <div className="hero__trust-divider" />
          <div className="hero__trust-item">
            <span>No lock-in contracts</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
