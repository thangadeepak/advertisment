import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import './App.css';
import Footer from './components/Footer';

// Assets
import heroBg from './assets/hero-bg.png';
import dashboardImg from './assets/dashboard.png';
import teamImg from './assets/team.png';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Parallax for Hero
  const yHero = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Dashboard Scroll Effect
  const scaleDash = useTransform(scrollYProgress, [0.1, 0.4], [0.8, 1]);
  const rotateDash = useTransform(scrollYProgress, [0.1, 0.4], [10, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    },
    viewport: { once: true }
  };

  return (
    <div className="App">
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <div className="light-leak"></div>
      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>

      {/* Navbar */}
      <nav className={isScrolled ? 'scrolled' : ''}>
        <motion.div className="logo">ADSHOOT.PRO</motion.div>
        <ul className="nav-links">
          {['home', 'features', 'about', 'pricing', 'contact'].map((item, i) => (
            <motion.li key={item} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <a href={`#${item}`}>{item.charAt(0).toUpperCase() + item.slice(1)}</a>
            </motion.li>
          ))}
        </ul>
        <a href="#login" className="login-btn">LOGIN</a>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero">
        <motion.div style={{ y: yHero, opacity: opacityHero, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          <img src={heroBg} alt="Studio background" className="hero-bg-img" />
        </motion.div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <motion.h1 
            className="gradient-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Manage Your Advertisement Shoots Smarter
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            The ultimate production OS for creative agencies. Manage clients, equipment, and workflows in one cinematic platform.
          </motion.p>
          <div className="hero-actions">
            <a href="#features" className="btn-primary">GET STARTED</a>
            <a href="#demo" className="btn-secondary">BOOK DEMO</a>
          </div>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="stats">
        <div className="container">
          <motion.div className="stats-grid" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            {[
              { val: '500+', label: 'Projects Managed' },
              { val: '120+', label: 'Creative Teams' },
              { val: '10K+', label: 'Media Files' },
              { val: '98%', label: 'Client Satisfaction' }
            ].map((stat, i) => (
              <motion.div key={i} className="stat-item" variants={fadeInUp}>
                <h2>{stat.val}</h2>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container">
        <motion.div className="section-title" {...fadeInUp}>
          <h2>Production Control</h2>
          <p>Everything you need to run a high-end creative studio.</p>
        </motion.div>
        <motion.div className="features-grid" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          {[
            { icon: '📅', title: 'Shoot Scheduling', desc: 'Plan complex multi-day shoots with automated crew call-sheets.' },
            { icon: '👥', title: 'Team Management', desc: 'Assign directors, DOPs, and editors. Track availability.' },
            { icon: '🛸', title: 'Drone Tracking', desc: 'Manage flight permits, equipment, and pilot logs.' },
            { icon: '🎬', title: 'Production Flow', desc: 'On-set execution with real-time logging and daily uploads.' },
            { icon: '💳', title: 'Payment Tracking', desc: 'Automated invoicing and production budget monitoring.' },
            { icon: '☁️', title: 'Cloud Storage', desc: 'Secure, high-speed storage for RAW footage and project assets.' }
          ].map((feature, i) => (
            <motion.div key={i} className="feature-card" variants={fadeInUp} whileHover={{ y: -10, borderColor: '#FF9F1C' }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="dashboard-section" ref={targetRef}>
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <h2>The Command Center</h2>
          </motion.div>
          <motion.div 
            className="dashboard-wrapper" 
            style={{ scale: scaleDash, rotateX: rotateDash }}
          >
            <img src={dashboardImg} alt="Production Dashboard" className="dashboard-img" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container" style={{ borderTop: '1px solid var(--border)', paddingTop: '10rem' }}>
        <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <motion.div {...fadeInUp}>
            <h2 className="gradient-text" style={{ fontSize: '3.5rem', fontFamily: 'var(--font-heading)', marginBottom: '2rem' }}>Our Vision</h2>
            <p style={{ color: 'var(--text-dim)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Born in the heart of production, ADSHOOT was built by filmmakers for filmmakers. 
            </p>
            <p style={{ color: 'var(--text-dim)' }}>
              We started as a small creative agency struggling to manage drones, equipment, and client feedback. 
              So we built the tool we always wanted.
            </p>
          </motion.div>
          <motion.div className="feature-card" style={{ padding: '0', border: 'none' }} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={teamImg} alt="Studio" style={{ width: '100%', borderRadius: '20px' }} />
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container" style={{ borderTop: '1px solid var(--border)', paddingTop: '10rem' }}>
        <motion.div className="section-title" {...fadeInUp}>
          <h2>Investment Plans</h2>
        </motion.div>
        <div className="pricing-grid">
          {[
            { type: 'Basic', price: '$199', features: ['5 Active Shoots', '3 Seats', '50GB Storage'] },
            { type: 'Pro', price: '$499', features: ['Unlimited Shoots', 'Full Access', 'Drone Logs'], featured: true },
            { type: 'Enterprise', price: 'Custom', features: ['White-labeled', 'API Access', 'On-premise'] }
          ].map((plan, i) => (
            <motion.div key={i} className={`pricing-card ${plan.featured ? 'featured' : ''}`} {...fadeInUp} transition={{ delay: i * 0.1 }}>
              {plan.featured && <div className="badge" style={{background: 'var(--accent)', color: 'black', padding: '0.3rem 1rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800, marginBottom: '1rem', display: 'inline-block'}}>MOST POPULAR</div>}
              <h4>{plan.type}</h4>
              <div className="price">{plan.price}<span>{plan.price !== 'Custom' ? '/mo' : ''}</span></div>
              <ul style={{listStyle: 'none', textAlign: 'left', marginBottom: '2rem', color: 'var(--text-dim)', fontSize: '0.9rem'}}>
                {plan.features.map((f, j) => <li key={j}>• {f}</li>)}
              </ul>
              <a href="#choose" className={plan.featured ? 'btn-primary' : 'btn-secondary'} style={{width: '100%', display: 'block'}}>CHOOSE {plan.type.toUpperCase()}</a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container" style={{ borderTop: '1px solid var(--border)', paddingTop: '10rem' }}>
        <div className="features-grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem' }}>
          <motion.div className="feature-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" placeholder="Full Name" className="contact-input" />
                <input type="email" placeholder="Email" className="contact-input" />
              </div>
              <textarea placeholder="Your message..." rows="5" className="contact-input"></textarea>
              <button type="submit" className="btn-primary" style={{ border: 'none', cursor: 'pointer' }}>SEND MESSAGE</button>
            </form>
          </motion.div>
          <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="feature-card">
              <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>OFFICE</h4>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>123 Cinematic Plaza, Studio City, CA</p>
            </div>
            <div className="feature-card">
              <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>EMAIL</h4>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>hello@adshoot.pro</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
