import React from 'react';
import './Footer.css';

const navLinks = [
  { label: 'Facility', href: '#facility' },
  { label: 'Programs', href: '#programs' },
  { label: 'Results', href: '#results' },
  { label: 'Trainers', href: '#trainers' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Use', href: '#' },
  { label: 'Refund Policy', href: '#' },
];

export default function Footer({ onCtaClick }) {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top row */}
        <div className="footer__top">
          <div className="footer__brand">
            <a href="/" className="footer__logo">ALPHA<span>GYM</span></a>
            <p className="footer__tagline">
              Engineered for those who refuse to settle for average.
            </p>
            <div className="footer__socials">
              <a href="#" aria-label="Instagram" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp" className="footer__social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__group-title">Navigate</h4>
            <ul>
              {navLinks.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__group-title">Contact</h4>
            <ul>
              <li><a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><a href="mailto:hello@alphagym.in">hello@alphagym.in</a></li>
              <li><span>Mon – Sun: 5 AM – 11 PM</span></li>
            </ul>
          </div>

          <div className="footer__links-group">
            <h4 className="footer__group-title">Location</h4>
            <ul>
              <li><span>Alpha GYM, 4th Floor</span></li>
              <li><span>Fitness Avenue, Koramangala</span></li>
              <li><span>Bengaluru, Karnataka 560034</span></li>
            </ul>
          </div>
        </div>

        {/* CTA strip */}
        <div className="footer__cta-strip">
          <p>Ready to start your transformation?</p>
          <button className="btn btn-primary" onClick={onCtaClick} id="footer-cta">
            Claim Free VIP Pass
          </button>
        </div>

        {/* Bottom row */}
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Alpha Gym. All rights reserved.</span>
          <div className="footer__legal">
            {legalLinks.map(l => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
