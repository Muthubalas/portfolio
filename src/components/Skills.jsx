import React, { useRef, useEffect, useState } from 'react';
import { skills, education, certifications, languages } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

function SkillBar({ name, level, accent }) {
  const ref = useRef(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setFilled(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="skill-bar">
      <div className="skill-bar-header">
        <span className="skill-bar-name">{name}</span>
        <span className="skill-bar-pct">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill ${accent ? 'accent' : ''}`}
          style={{ width: filled ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const headerRef = useScrollReveal();
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section className="section" id="skills">
      <div ref={headerRef} className="section-header anim-fade-up">
        <span className="section-num">03</span>
        <h2 className="section-title">Skills</h2>
        <div className="section-rule" />
      </div>

      <div className="skills-layout">
        <div ref={leftRef} className="skills-col anim-fade-up">
          <div className="skill-group">
            <div className="skill-group-label">Frontend</div>
            {skills.frontend.map(s => (
              <SkillBar key={s.name} {...s} accent />
            ))}
          </div>

          <div className="skill-group" style={{ marginTop: '2.5rem' }}>
            <div className="skill-group-label">Backend</div>
            {skills.backend.map(s => (
              <SkillBar key={s.name} {...s} />
            ))}
          </div>
        </div>

        <div ref={rightRef} className="skills-col anim-fade-up" style={{ transitionDelay: '0.15s' }}>
          <div className="skill-group">
            <div className="skill-group-label">Tools & Platforms</div>
            <div className="tools-grid">
              {skills.tools.map(t => (
                <span key={t} className="tool-chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="info-cards">
            <div className="info-card">
              <div className="info-card-label">Education</div>
              <div className="info-card-title">{education.degree}</div>
              <div className="info-card-sub">{education.institute}</div>
            </div>

            <div className="info-card">
              <div className="info-card-label">Certifications</div>
              <div className="cert-list">
                {certifications.map(c => (
                  <div key={c} className="cert-badge">{c}</div>
                ))}
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-label">Languages</div>
              <div className="lang-list">
                {languages.map(l => (
                  <span key={l} className="tool-chip">{l}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
