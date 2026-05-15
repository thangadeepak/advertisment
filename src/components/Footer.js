import React from 'react';

const Footer = () => {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: '1rem' }}>ADSHOOT.PRO</div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Providing the backbone for the world's most creative advertisement shoots.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/#features">Features</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/#pricing">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '3rem', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
          © 2026 Advertisement Shoot Management System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
