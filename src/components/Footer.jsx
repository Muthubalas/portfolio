import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="footer-logo">MUTHU<span>BALA</span></span>
        <span className="footer-tagline">Full Stack Developer · Chennai, India</span>
      </div>
      <div className="footer-right">
        <span>© {new Date().getFullYear()} Muthubala. All rights reserved.</span>
      </div>
    </footer>
  );
}
