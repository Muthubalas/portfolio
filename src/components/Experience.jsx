import React from 'react';
import { experiences } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Experience.css';

function ExpItem({ company, period, role, bullets, index }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="exp-item anim-fade-up"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="exp-meta">
        <div className="exp-company">{company}</div>
        <div className="exp-period">{period}</div>
      </div>
      <div className="exp-body">
        <div className="exp-role">{role}</div>
        <ul className="exp-bullets">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  const headerRef = useScrollReveal();

  return (
    <section className="section" id="experience">
      <div ref={headerRef} className="section-header anim-fade-up">
        <span className="section-num">01</span>
        <h2 className="section-title">Work Experience</h2>
        <div className="section-rule" />
      </div>

      <div className="exp-list">
        {experiences.map((exp, i) => (
          <ExpItem key={exp.company} {...exp} index={i} />
        ))}
      </div>
    </section>
  );
}
