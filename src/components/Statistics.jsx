import React from 'react';
import useReveal from '../hooks/useReveal';
import './Statistics.css';

const stats = [
  { value: '500+', label: 'Transformations', detail: 'Real members. Real results.' },
  { value: '15+',  label: 'Elite Coaches',   detail: 'Certified & experienced.' },
  { value: '24/7', label: 'Open Access',     detail: 'Train on your schedule.' },
  { value: '10K',  label: 'Sq Ft Facility',  detail: 'Engineered for performance.' },
];

export default function Statistics() {
  const [ref, visible] = useReveal();

  return (
    <section className="stats" id="results">
      <div className="container" ref={ref}>
        <div className="stats__header">
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>The Numbers</span>
          <h2 className={`stats__heading reveal reveal-delay-1 ${visible ? 'visible' : ''}`}>
            The evidence <span className="text-accent">speaks first.</span>
          </h2>
        </div>

        <div className="stats__grid">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`stat-card reveal reveal-delay-${i + 1} ${visible ? 'visible' : ''}`}
            >
              <span className="stat-card__value">{s.value}</span>
              <span className="stat-card__label">{s.label}</span>
              <span className="stat-card__detail">{s.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
