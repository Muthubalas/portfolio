import React from 'react';
import { profile } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const contactItems = [
  { icon: '📞', label: 'Phone', value: '+91 90473 73460', href: 'tel:+919047373460' },
  { icon: '✉', label: 'Email', value: 'muthubala894@gmail.com', href: 'mailto:muthubala894@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'muthubalaselvam-8636a7319', href: 'https://www.linkedin.com/in/muthubala-selvam-8636a7319/' },
  { icon: '📍', label: 'Location', value: 'Chennai, Tamil Nadu, India', href: null },
];

export default function Contact() {
  const headerRef = useScrollReveal();
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section className="section" id="contact">
      <div ref={headerRef} className="section-header anim-fade-up">
        <span className="section-num">04</span>
        <h2 className="section-title">Contact</h2>
        <div className="section-rule" />
      </div>

      <div className="contact-layout">
        <div ref={leftRef} className="contact-left anim-fade-up">
          <p className="contact-cta">
            Let's build something <span>great</span> together.
          </p>
          <p className="contact-sub">
            Open to new full-time opportunities, freelance projects, or just a great conversation about web development. Reach out anytime — I'd love to connect.
          </p>
          <a href="https://mail.google.com/mail/?view=cm&to=muthubala894@gmail.com"
  target="_blank" className="btn btn-primary">
            Send an Email →
          </a>
        </div>

        <div ref={rightRef} className="contact-right anim-fade-up" style={{ transitionDelay: '0.12s' }}>
          {contactItems.map((item) =>
            item.href ? (
              <a key={item.label} href={item.href} className="contact-row" target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <div className="contact-icon">{item.icon}</div>
                <div className="contact-text">
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
                <span className="contact-arrow">↗</span>
              </a>
            ) : (
              <div key={item.label} className="contact-row no-hover">
                <div className="contact-icon">{item.icon}</div>
                <div className="contact-text">
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
