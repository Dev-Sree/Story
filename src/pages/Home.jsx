import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const features = [
    {
      icon: '🚀',
      title: 'Fast & Reliable',
      description: 'Lightning-fast solutions that deliver results when you need them most.'
    },
    {
      icon: '💡',
      title: 'Innovative Solutions',
      description: 'Cutting-edge technology and creative approaches to solve your challenges.'
    },
    {
      icon: '🎯',
      title: 'Goal-Oriented',
      description: 'We focus on achieving your business objectives with precision and care.'
    },
    {
      icon: '🤝',
      title: 'Expert Support',
      description: '24/7 dedicated support from our team of experienced professionals.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '15+', label: 'Years Experience' }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Transform Your Business <span className="gradient-text">With Innovation</span>
              </h1>
              <p className="hero-description">
                We deliver cutting-edge solutions that drive growth and success. 
                Partner with us to unlock your business's full potential.
              </p>
              <div className="hero-buttons">
                <Link to="/contact" className="btn btn-primary">
                  Get Started
                  <span className="btn-arrow">→</span>
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  Our Services
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-card card-1">
                <div className="card-icon">📊</div>
                <div className="card-text">
                  <h4>Analytics</h4>
                  <p>Real-time insights</p>
                </div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">⚡</div>
                <div className="card-text">
                  <h4>Performance</h4>
                  <p>Lightning fast</p>
                </div>
              </div>
              <div className="floating-card card-3">
                <div className="card-icon">🔒</div>
                <div className="card-text">
                  <h4>Security</h4>
                  <p>Bank-level protection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Join hundreds of satisfied clients and take your business to the next level
            </p>
            <Link to="/contact" className="btn btn-light">
              Contact Us Today
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home