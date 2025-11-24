import './About.css'

function About() {
  const team = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Visionary leader with 20+ years in tech'
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'Tech innovator and problem solver'
    },
    {
      name: 'Michael Chen',
      role: 'Creative Director',
      image: '👨‍🎨',
      bio: 'Award-winning designer and creative'
    },
    {
      name: 'Emily Davis',
      role: 'Head of Operations',
      image: '👩‍💼',
      bio: 'Operations expert and team builder'
    }
  ]

  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, never settling for mediocrity.'
    },
    {
      icon: '🤝',
      title: 'Integrity',
      description: 'We build trust through transparency, honesty, and ethical practices.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We embrace change and constantly seek better ways to serve our clients.'
    },
    {
      icon: '❤️',
      title: 'Passion',
      description: 'We love what we do and bring enthusiasm to every project.'
    }
  ]

  return (
    <div className="about">
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="page-title">About Our Company</h1>
            <p className="page-subtitle">
              Building the future of business, one innovation at a time
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-grid">
            <div className="story-image">
              <div className="story-image-placeholder">
                <span className="placeholder-icon">🚀</span>
              </div>
            </div>
            <div className="story-content">
              <h2 className="section-title-dark">Our Story</h2>
              <p className="story-text">
                Founded in 2020, BizSolutions started with a simple mission: to help businesses 
                thrive in the digital age. What began as a small team of passionate innovators 
                has grown into a full-service agency serving clients worldwide.
              </p>
              <p className="story-text">
                We believe that every business deserves access to world-class solutions, 
                regardless of size or budget. Our approach combines cutting-edge technology 
                with proven strategies to deliver measurable results.
              </p>
              <p className="story-text">
                Today, we're proud to have helped over 500 businesses transform their operations, 
                reach new customers, and achieve their goals. But we're just getting started.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title-dark">Our Core Values</h2>
            <p className="section-subtitle-dark">
              The principles that guide everything we do
            </p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title-dark">Meet Our Team</h2>
            <p className="section-subtitle-dark">
              The talented people behind our success
            </p>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="team-image">{member.image}</div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <div className="team-social">
                  <a href="#" className="team-social-link">LinkedIn</a>
                  <a href="#" className="team-social-link">Twitter</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-banner">
        <div className="container">
          <div className="stats-banner-grid">
            <div className="banner-stat">
              <h3 className="banner-stat-number">500+</h3>
              <p className="banner-stat-label">Projects Delivered</p>
            </div>
            <div className="banner-stat">
              <h3 className="banner-stat-number">98%</h3>
              <p className="banner-stat-label">Client Satisfaction</p>
            </div>
            <div className="banner-stat">
              <h3 className="banner-stat-number">50+</h3>
              <p className="banner-stat-label">Team Members</p>
            </div>
            <div className="banner-stat">
              <h3 className="banner-stat-number">15+</h3>
              <p className="banner-stat-label">Years Experience</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About