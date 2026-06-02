import React from 'react';
import useReveal from '../hooks/useReveal';
import './Programs.css';

const programs = [
  {
    id: 'strength',
    tag: 'Protocol 01',
    title: 'Strength & Hypertrophy',
    desc: 'Progressive overload systems designed by certified coaches. Build raw strength and elite muscle mass using evidence-based programming.',
    image: '/program-strength.png',
    metrics: ['5-Day Split', 'Coaching Included', 'Nutrition Plan'],
  },
  {
    id: 'conditioning',
    tag: 'Protocol 02',
    title: 'Metabolic Conditioning',
    desc: 'High-intensity, interval-based protocols that accelerate fat loss while preserving muscle. Built for those who demand rapid results.',
    image: '/program-conditioning.png',
    metrics: ['Fat Loss Focused', 'Group & Solo', 'Real-Time Tracking'],
  },
  {
    id: 'transformation',
    tag: 'Protocol 03',
    title: 'Body Transformation',
    desc: 'Our flagship 90-day transformation program. Total body recomposition combining strength, conditioning, nutrition coaching, and accountability.',
    image: '/program-transformation.png',
    metrics: ['90-Day Program', 'Dedicated Coach', 'Guaranteed Results'],
  },
];

export default function Programs() {
  const [ref, visible] = useReveal();

  return (
    <section className="programs" id="programs" ref={ref}>
      <div className="container">
        <div className="programs__header">
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>The Protocols</span>
          <h2 className={`programs__title reveal reveal-delay-1 ${visible ? 'visible' : ''}`}>
            Choose your <span className="text-accent">transformation path.</span>
          </h2>
          <p className={`programs__sub reveal reveal-delay-2 ${visible ? 'visible' : ''}`}>
            Every program is engineered with a specific outcome. Tell us your goal — we have the system to get you there.
          </p>
        </div>

        <div className="programs__grid">
          {programs.map((p, i) => (
            <div
              key={p.id}
              className={`program-card reveal reveal-delay-${i + 1} ${visible ? 'visible' : ''}`}
              id={`program-${p.id}`}
            >
              {/* BG Image */}
              <div
                className="program-card__bg"
                style={{ backgroundImage: `url(${p.image})` }}
              />
              <div className="program-card__overlay" />

              {/* Content */}
              <div className="program-card__content">
                <span className="program-card__tag">{p.tag}</span>
                <h3 className="program-card__title">{p.title}</h3>
                <p className="program-card__desc">{p.desc}</p>

                <div className="program-card__metrics">
                  {p.metrics.map(m => (
                    <span key={m} className="program-card__metric">{m}</span>
                  ))}
                </div>

                <a href="#cta" className="program-card__link">
                  View Protocol
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
