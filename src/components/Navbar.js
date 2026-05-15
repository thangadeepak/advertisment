import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? 'scrolled' : ''}>
      <Link to="/" className="logo" style={{ textDecoration: 'none' }}>ADSHOOT.PRO</Link>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="/#features">Features</a></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <a href="#login" className="login-btn">LOGIN</a>
    </nav>
  );
};

export default Navbar;
