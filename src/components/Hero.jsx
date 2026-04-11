import React from 'react';
import { profile, stats, techTicker } from '../data';
import './Hero.css';

export default function Hero() {
  const doubled = [...techTicker, ...techTicker];

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            Full Stack Developer
          </div>

          <h1 className="hero-heading">
            Crafting<br />
            <span className="hero-accent">Scalable</span><br />
            Web Apps.
          </h1>

          <p className="hero-desc">{profile.summary}</p>

          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#experience" className="btn btn-outline">View Work</a>
          </div>

          <div className="hero-socials">
            <a href="https://mail.google.com/mail/?view=cm&to=muthubala894@gmail.com"
  target="_blank" className="social-chip">{profile.email}</a>
            <a href='https://www.linkedin.com/in/muthubala-selvam-8636a7319/' target="_blank" rel="noreferrer" className="social-chip">LinkedIn ↗</a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-stats">
            {stats.map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="hero-badge-area">
            <div className="availability-badge">
              <span className="badge-dot" />
              Available for opportunities
            </div>
            <div className="hero-location">📍 {profile.location}</div>
          </div>

          <div className="hero-stack-box">
            <div className="stack-label">Core Technologies</div>
            <div className="stack-grid">
              {['React.js','Angular','Node.js','PHP Laravel','MongoDB','JWT','REST APIs','Redux','AWS S3'].map(t => (
                <span key={t} className="stack-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-bar">
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <React.Fragment key={i}>
              <span className="ticker-item">{item}</span>
              <span className="ticker-dot">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
