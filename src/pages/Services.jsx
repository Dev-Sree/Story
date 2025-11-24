import { Link } from 'react-router-dom'
import './Services.css'

function Services() {
  const services = [
    {
      icon: '💼',
      title: 'Business Consulting',
      description: 'Strategic guidance to transform your business operations and achieve sustainable growth.',
      features: [
        'Business Strategy Development',
        'Market Analysis & Research',
        'Process Optimization',
        'Change Management'
      ],
      price: 'From $5,000'
    },
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom websites and web applications built with cutting-edge technologies.',
      features: [
        'Responsive Design',
        'E-commerce Solutions',
        'Web Applications',
        'API Integration'
      ],
      price: 'From $10,000'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps that engage users and drive results.',
      features: [
        'iOS & Android Apps',
        'Cross-platform Solutions',
        'App Store Optimization',
        'Ongoing Support'
      ],
      price: 'From $15,000'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that enhance user experience and brand identity.',
      features: [
        'User Research',
        'Wireframing & Prototyping',
        'Visual Design',
        'Usability Testing'
      ],
      price: 'From $3,000'
    },
    {
      icon: '📊',
      title: 'Digital Marketing',
      description: 'Data-driven marketing strategies that boost visibility and drive conversions.',
      features: [
        'SEO & SEM',
        'Social Media Marketing',
        'Content Strategy',
        'Analytics & Reporting'
      ],
      price: 'From $2,000/month'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for modern businesses.',
      features: [
        'Cloud Migration',
        'Infrastructure Setup',
        'Security & Compliance',
        '24/7 Monitoring'
      ],
      price: 'From $4,000'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We learn about your business, goals, and challenges'
    },
    {
      step: '02',
      title: 'Strategy',
      description: 'We develop a customized plan tailored to your needs'
    },
    {
      step: '03',
      title: 'Execution',
      description: 'We implement the solution with precision and care'
    },
    {
      step: '04',
      title: 'Support',
      description: 'We provide ongoing support and optimization'
    }
  ]

  return (
    <div className="services">
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <h1 className="page-title">Our Services</h1>
            <p className="page-subtitle">
              Comprehensive solutions designed to help your business thrive in the digital age
            </p>
          </div>
        </div>
      </section>

      <section className="section services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="service-footer">
                  <p className="service-price">{service.price}</p>
                  <Link to="/contact" className="service-button">
                    Get Started →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title-dark">Our Process</h2>
            <p className="section-subtitle-dark">
              A proven methodology that delivers results
            </p>
          </div>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="process-step">{item.step}</div>
                <h3 className="process-title">{item.title}</h3>
                <p className="process-description">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="process-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section-services">
        <div className="container">
          <div className="cta-content-services">
            <h2 className="cta-title-services">Ready to Transform Your Business?</h2>
            <p className="cta-description-services">
              Let's discuss how our services can help you achieve your goals
            </p>
            <Link to="/contact" className="btn btn-light">
              Schedule a Consultation
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services