import React, { useEffect } from 'react';
import heroBg from '../assets/hero-bg.png';
import dashboardImg from '../assets/dashboard.png';

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <header id="home" className="hero">
        <img src={heroBg} alt="Studio background" className="hero-bg-img" />
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos>
          <h1 className="gradient-text">Manage Your Advertisement Shoots Smarter</h1>
          <p>
            The ultimate production OS for creative agencies. Manage clients, equipment, 
            drone shoots, editing workflows, and payments in one cinematic platform.
          </p>
          <div className="hero-actions">
            <a href="#get-started" className="btn-primary">GET STARTED</a>
            <a href="#demo" className="btn-secondary">BOOK DEMO</a>
          </div>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item" data-aos>
              <h2>500+</h2>
              <p>Projects Managed</p>
            </div>
            <div className="stat-item" data-aos>
              <h2>120+</h2>
              <p>Creative Teams</p>
            </div>
            <div className="stat-item" data-aos>
              <h2>10K+</h2>
              <p>Media Files</p>
            </div>
            <div className="stat-item" data-aos>
              <h2>98%</h2>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container">
        <div className="section-title" data-aos>
          <h2>Production Control</h2>
          <p>Everything you need to run a high-end creative studio.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card" data-aos>
            <div className="feature-icon">📅</div>
            <h3>Shoot Scheduling</h3>
            <p>Plan complex multi-day shoots with automated crew call-sheets and location maps.</p>
          </div>
          <div className="feature-card" data-aos>
            <div className="feature-icon">👥</div>
            <h3>Team Management</h3>
            <p>Assign directors, DOPs, and editors. Track availability and task progress.</p>
          </div>
          <div className="feature-card" data-aos>
            <div className="feature-icon">🛸</div>
            <h3>Drone Shoot Tracking</h3>
            <p>Manage flight permits, drone equipment, and pilot logs for aerial cinematography.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Client Management</h3>
            <p>Dedicated portals for clients to review dailies, give feedback, and approve cuts.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Payment Tracking</h3>
            <p>Automated invoicing, milestone payments, and production budget monitoring.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>File Uploads</h3>
            <p>Secure, high-speed storage for RAW footage and project assets with version control.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Analytics Dashboard</h3>
            <p>Deep insights into production efficiency, revenue, and project margins.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Equipment Management</h3>
            <p>Inventory tracking for cameras, lenses, and lighting with maintenance alerts.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="dashboard-section">
        <div className="container">
          <div className="section-title" data-aos>
            <h2>The Command Center</h2>
            <p>A powerful interface designed for high-stakes production management.</p>
          </div>
          <div className="dashboard-wrapper" data-aos>
            <img src={dashboardImg} alt="Production Dashboard" className="dashboard-img" />
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="container">
        <div className="section-title" data-aos>
          <h2>The Workflow</h2>
          <p>A seamless transition from concept to final delivery.</p>
        </div>
        <div className="workflow-steps">
          <div className="step" data-aos>
            <div className="step-num">1</div>
            <h4>Client Booking</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>Initial inquiry and contract signing.</p>
          </div>
          <div className="step" data-aos>
            <div className="step-num">2</div>
            <h4>Shoot Planning</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>Scripting, storyboarding, and scouting.</p>
          </div>
          <div className="step" data-aos>
            <div className="step-num">3</div>
            <h4>Production</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>On-set execution with real-time logging.</p>
          </div>
          <div className="step" data-aos>
            <div className="step-num">4</div>
            <h4>Editing</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>Post-production and sound design.</p>
          </div>
          <div className="step" data-aos>
            <div className="step-num">5</div>
            <h4>Approval</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>Client review and revision cycle.</p>
          </div>
          <div className="step" data-aos>
            <div className="step-num">6</div>
            <h4>Delivery</h4>
            <p style={{fontSize: '0.85rem', color: 'var(--text-dim)'}}>Final export and project archiving.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
