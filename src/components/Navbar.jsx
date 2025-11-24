import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <NavLink to="/" className="logo" onClick={closeMobileMenu}>
            <span className="logo-icon">⚡</span>
            <span className="logo-text">BizSolutions</span>
          </NavLink>

          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <NavLink 
              to="/" 
              className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
              onClick={closeMobileMenu}
            >
              Home
            </NavLink>
            <NavLink 
              to="/about" 
              className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
              onClick={closeMobileMenu}
            >
              About
            </NavLink>
            <NavLink 
              to="/services" 
              className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
              onClick={closeMobileMenu}
            >
              Services
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}
              onClick={closeMobileMenu}
            >
              Contact
            </NavLink>
            <NavLink 
              to="/contact" 
              className="cta-button"
              onClick={closeMobileMenu}
            >
              Get Started
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar