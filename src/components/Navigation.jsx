import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navigation = ({ isMobile }) => {
  const location = useLocation()
  const { isAuthenticated, logout, user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const navItems = [
    { path: '/', label: 'Accueil', icon: '🏠' },
    { path: '/community', label: 'Communauté', icon: '👥' },
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/create', label: 'Créer', icon: '➕' },
    { path: '/my-polls', label: 'Mes Sondages', icon: '📝' },
  ]

  if (!isAuthenticated) {
    navItems.push(
      { path: '/login', label: 'Connexion', icon: '🔐' },
      { path: '/register', label: 'Inscription', icon: '📝' }
    )
  }

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
  }

  if (isMobile) {
    return (
      <nav className="nav">
        <ul className="nav-list">
          {navItems.slice(0, 5).map((item) => (
            <li key={item.path} className="nav-item">
              <Link 
                to={item.path} 
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          ))}
          
          {isAuthenticated && (
            <li className="nav-item">
              <button 
                onClick={handleLogout}
                className="nav-link"
              >
                <span className="nav-icon">🚪</span>
                <span className="nav-label">Déconnexion</span>
              </button>
            </li>
          )}
        </ul>
      </nav>
    )
  }

  return (
    <nav className="nav">
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path} className="nav-item">
            <Link 
              to={item.path} 
              className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
            >
              {item.icon} {item.label}
            </Link>
          </li>
        ))}
        
        {isAuthenticated && (
          <li className="nav-item user-section">
            <span className="user-name">
              👤 {user?.name}
            </span>
            <button 
              onClick={logout}
              className="btn-logout"
            >
              Déconnexion
            </button>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navigation