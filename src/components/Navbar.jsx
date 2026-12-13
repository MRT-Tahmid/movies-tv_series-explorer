
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function Navbar({ watchlistCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">

      {/* Application Logo */}
      <NavLink to="/" className="logo" onClick={closeMenu}>
        Movies & TV Explorer
      </NavLink>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="menu-toggle"
        aria-label="Toggle menu"
        aria-expanded={isMenuOpen}
        aria-controls="nav-links"
        onClick={() => setIsMenuOpen(prev => !prev)}
      >
        &#9776;
      </button>

      {/* Navigation Links */}
      <nav
        id="nav-links"
        className={`nav-links ${isMenuOpen ? 'open' : ''}`}
        aria-label="Main"
      >
        <NavLink to="/" end onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/movies" onClick={closeMenu}>
          Movies
        </NavLink>

        <NavLink to="/tv" onClick={closeMenu}>
          TV Shows
        </NavLink>

        <NavLink to="/watchlist" onClick={closeMenu}>
          My Watchlist <span className="badge">{watchlistCount}</span>
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>
      </nav>

    </header>
  )
}

export default Navbar
