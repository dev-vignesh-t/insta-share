import {useState} from 'react'
import {Link, NavLink, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import {SearchIcon, HamburgerIcon, CloseIcon} from '../Icons'
import './index.css'

const Header = ({searchInput, onSearchInput, onSearchSubmit}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const onLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const handleSearch = e => {
    if (e.key === 'Enter' || e.type === 'click') {
      if (onSearchSubmit) onSearchSubmit()
    }
  }

  return (
    <>
      <nav className="header-nav">
        <Link to="/" className="header-logo-link">
          <img
            src="https://res.cloudinary.com/dyuv473hl/image/upload/v1777273996/Standard_Collection_8_b0of65.png"
            alt="website logo"
            className="header-logo-img"
          />
          <h1 className="header-logo-title">Insta Share</h1>
        </Link>

        <div className="header-search-container">
          <input
            type="search"
            className="header-search-input"
            placeholder="Search Caption"
            value={searchInput || ''}
            onChange={e => onSearchInput && onSearchInput(e.target.value)}
            onKeyDown={handleSearch}
          />
          <button
            type="button"
            data-testid="searchIcon"
            className="header-search-btn"
            onClick={handleSearch}
          >
            <SearchIcon size={16} />
          </button>
        </div>

        {/* Desktop nav */}
        <ul className="header-nav-list header-desktop-nav">
          <li className="header-nav-item">
            <NavLink
              to="/"
              end
              className={({isActive}) =>
                isActive ? 'header-nav-link active' : 'header-nav-link'
              }
            >
              Home
            </NavLink>
          </li>
          <li className="header-nav-item">
            <NavLink
              to="/my-profile"
              className={({isActive}) =>
                isActive ? 'header-nav-link active' : 'header-nav-link'
              }
            >
              Profile
            </NavLink>
          </li>
          <li className="header-nav-item">
            <button
              type="button"
              className="header-logout-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="header-hamburger"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          {menuOpen ? <CloseIcon size={22} /> : <HamburgerIcon size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <ul className="header-mobile-menu">
          <li className="header-nav-item">
            <NavLink
              to="/"
              end
              className="header-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li className="header-nav-item">
            <NavLink
              to="/my-profile"
              className="header-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Profile
            </NavLink>
          </li>
          <li className="header-nav-item">
            <button
              type="button"
              className="header-logout-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      )}
    </>
  )
}

export default Header
