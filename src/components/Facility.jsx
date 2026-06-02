import React from 'react';
import useReveal from '../hooks/useReveal';
import './Facility.css';

const shots = [
  { src: '/facility-bg.png', label: 'The Main Floor', span: 'large' },
  { src: '/program-strength.png', label: 'Strength Zone', span: 'small' },
  { src: '/program-conditioning.png', label: 'Conditioning Bay', span: 'small' },
];

const highlights = [
  { icon: '⚡', text: '15,000 sq ft of engineered performance space' },
  { icon: '🏆', text: 'Premium brand equipment — Eleiko, Hammer Strength' },
  { icon: '🔥', text: 'Dedicated Strength, Conditioning & Recovery zones' },
  { icon: '✦',  text: 'Climate-controlled environment, 24/7 access' },
];

export default function Facility() {
  const [ref, visible] = useReveal();

  return (
    <section className="facility" id="facility" ref={ref}>
      <div className="container">
        {/* Header */}
        <div className="facility__header">
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>The Architecture</span>
          <h2 className={`facility__title reveal reveal-delay-1 ${visible ? 'visible' : ''}`}>
            Built for those who <span className="text-accent">refuse to settle.</span>
          </h2>
          <p className={`facility__sub reveal reveal-delay-2 ${visible ? 'visible' : ''}`}>
            Every corner of Alpha Gym is precision-engineered for maximum output.
            Not a machine is out of place. Not a detail is overlooked.
          </p>
        </div>

        {/* Photo Grid */}
        <div className={`facility__grid reveal reveal-delay-2 ${visible ? 'visible' : ''}`}>
          {shots.map(s => (
            <div key={s.label} className={`facility__shot facility__shot--${s.span}`}>
              <img src={s.src} alt={s.label} loading="lazy" />
              <div className="facility__shot-overlay">
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className={`facility__highlights reveal reveal-delay-3 ${visible ? 'visible' : ''}`}>
          {highlights.map(h => (
            <div key={h.text} className="facility__highlight-item">
              <span className="facility__highlight-icon">{h.icon}</span>
              <span>{h.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
