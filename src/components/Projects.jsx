import React from 'react';
import { projects } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

export default function Projects() {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal();

  return (
    <section className="section" id="projects">
      <div ref={headerRef} className="section-header anim-fade-up">
        <span className="section-num">02</span>
        <h2 className="section-title">Projects</h2>
        <div className="section-rule" />
      </div>

      <div ref={gridRef} className="projects-grid anim-fade-up">
        {projects.map((p) => (
          <div key={p.num} className="proj-card">
            <div className="proj-top-bar" />
            <div className="proj-num">{p.num}</div>
            <h3 className="proj-title">{p.title}</h3>
            <p className="proj-desc">{p.description}</p>
            <div className="proj-tags">
              {p.tags.map(t => (
                <span key={t} className="proj-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
