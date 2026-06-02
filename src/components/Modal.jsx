import React, { useState } from 'react';
import './Modal.css';

export default function Modal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setSubmitted(false); setForm({ name: '', phone: '' }); }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className={`modal-backdrop ${isOpen ? 'modal-backdrop--open' : ''}`} onClick={handleClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {/* Close btn */}
        <button className="modal__close" onClick={handleClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {!submitted ? (
          <>
            <div className="modal__header">
              <span className="section-label">Limited Availability</span>
              <h2 className="modal__title">Claim Your<br /><span className="text-accent">1-Day VIP Pass</span></h2>
              <p className="modal__sub">
                Experience everything Alpha Gym has to offer — completely free.
                No commitment. No credit card.
              </p>
            </div>

            <form className="modal__form" onSubmit={handleSubmit}>
              <div className="modal__field">
                <label htmlFor="modal-name">Your Name</label>
                <input
                  id="modal-name"
                  type="text"
                  placeholder="e.g. Arjun Sharma"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  required
                  autoFocus
                />
              </div>
              <div className="modal__field">
                <label htmlFor="modal-phone">WhatsApp Number</label>
                <input
                  id="modal-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary modal__submit ${loading ? 'loading' : ''}`}
                disabled={loading}
                id="modal-submit-btn"
              >
                {loading ? (
                  <span className="modal__spinner" />
                ) : (
                  <>Confirm My Free Pass <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                )}
              </button>

              <p className="modal__guarantee">
                🔒 Your information is 100% private. We'll WhatsApp you within 30 minutes.
              </p>
            </form>
          </>
        ) : (
          <div className="modal__success">
            <div className="modal__success-icon">✓</div>
            <h2 className="modal__title">You're In, <span className="text-accent">{form.name.split(' ')[0]}!</span></h2>
            <p className="modal__sub">
              Your VIP Pass is confirmed. Expect a WhatsApp message from us within the next 30 minutes with all the details.
            </p>
            <div className="modal__success-detail">
              Get ready to experience the Alpha standard.
            </div>
            <button className="btn btn-secondary" onClick={handleClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
