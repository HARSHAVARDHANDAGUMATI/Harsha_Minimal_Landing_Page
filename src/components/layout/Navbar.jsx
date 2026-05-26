import { useState } from 'react'
import Button from '../common/Button'
import Logo from '../common/Logo'
import { navLinks } from '../../data/navLinks'

function Navbar({ onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#home" aria-label="Nexcent home" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('home'); }}>
          <Logo />
        </a>

        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-navigation"
          className={`site-header__nav${isMenuOpen ? ' is-open' : ''}`}
          aria-label="Primary"
        >
          <ul className="site-header__menu">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  className={`site-header__link${link.isActive ? ' is-active' : ''}`}
                  href={link.href}
                  onClick={(e) => {
                    closeMenu();
                    if (onNavigate) onNavigate('home');
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="site-header__actions">
            <Button href="#login" variant="ghost" onClick={(e) => { e.preventDefault(); closeMenu(); onNavigate && onNavigate('login'); }}>
              Login
            </Button>
            <Button href="#signup" variant="primary" onClick={(e) => { e.preventDefault(); closeMenu(); onNavigate && onNavigate('signup'); }}>
              Sign up
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
