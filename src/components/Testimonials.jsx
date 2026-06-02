import React from 'react';
import useReveal from '../hooks/useReveal';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Rohan Sharma',
    role: 'Software Engineer, 26',
    quote: 'I tried 3 gyms before Alpha. None of them came close. The coaching quality, the equipment, the atmosphere — it\'s a completely different experience. Lost 14kg in 4 months.',
    result: '−14 kg in 4 months',
    initial: 'R',
  },
  {
    id: 2,
    name: 'Priya Menon',
    role: 'Marketing Manager, 29',
    quote: 'As a woman, I was intimidated by the idea of a "serious" gym. Alpha\'s team made me feel welcomed and pushed me beyond what I thought was possible. Best decision I\'ve made.',
    result: '−9 kg, Gained Confidence',
    initial: 'P',
  },
  {
    id: 3,
    name: 'Arjun Nair',
    role: 'College Student, 21',
    quote: 'The 90-day transformation program is insane — in the best way. Coach Rahul mapped out everything: training, diet, recovery. I gained 7kg of muscle. The results speak for themselves.',
    result: '+7 kg Muscle in 90 Days',
    initial: 'A',
  },
];

export default function Testimonials() {
  const [ref, visible] = useReveal();

  return (
    <section className="testimonials" id="trainers" ref={ref}>
      <div className="container">
        <div className="testimonials__header">
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>The Community</span>
          <h2 className={`testimonials__title reveal reveal-delay-1 ${visible ? 'visible' : ''}`}>
            Real people. <span className="text-accent">Real results.</span>
          </h2>
          <p className={`testimonials__sub reveal reveal-delay-2 ${visible ? 'visible' : ''}`}>
            Don't take our word for it. Here's what 500+ transformations look like.
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`testimonial-card reveal reveal-delay-${i + 1} ${visible ? 'visible' : ''}`}
            >
              <div className="testimonial-card__quote-mark">&ldquo;</div>
              <p className="testimonial-card__text">{t.quote}</p>

              <div className="testimonial-card__result">
                <span className="testimonial-card__result-label">Result</span>
                <span className="testimonial-card__result-value">{t.result}</span>
              </div>

              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">{t.initial}</div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__role">{t.role}</div>
                </div>
                <div className="testimonial-card__stars">★★★★★</div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof ticker */}
        <div className={`testimonials__ticker reveal reveal-delay-4 ${visible ? 'visible' : ''}`}>
          <div className="testimonials__ticker-track">
            {['4.9★ on Google', '500+ Transformations', 'Best Gym in the City', 'Expert Certified Coaches', 'No Lock-in Contracts', 'Free Trial Available', '4.9★ on Google', '500+ Transformations', 'Best Gym in the City', 'Expert Certified Coaches'].map((item, i) => (
              <span key={i} className="testimonials__ticker-item">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
