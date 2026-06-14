import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import WhatsAppChat from './WhatsAppChat';

const Navbar = ({ activeTab, onTabChange, isAuthenticated, user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { translate } = useLanguage();

  const navItems = [
    { id: 'home', icon: 'fas fa-home', label: translate('home') },
    { id: 'chat', icon: 'fas fa-comments', label: translate('chat') },
    { id: 'weather', icon: 'fas fa-cloud-sun', label: translate('weather') },
    { id: 'market', icon: 'fas fa-chart-line', label: translate('market') },
    { id: 'records', icon: 'fas fa-clipboard-list', label: translate('records') },
    { id: 'settings', icon: 'fas fa-cog', label: translate('settings') }
  ];

  const handleTabChange = (tabId) => {
    onTabChange(tabId);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    onLogout();
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <i className="fas fa-seedling"></i>
        {translate('appTitle')}
      </div>

      <button
        className="mobile-menu-toggle"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      <ul className={`navbar-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <li key={item.id} className="nav-item">
            <button
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleTabChange(item.id)}
            >
              <i className={item.icon}></i>
              {item.label}
            </button>
          </li>
        ))}

        {/* WhatsApp Button */}
        <li className="nav-item">
          <WhatsAppChat />
        </li>

        {/* Authentication Buttons */}
        {!isAuthenticated ? (
          <>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'register' ? 'active' : ''}`}
                onClick={() => handleTabChange('register')}
              >
                <i className="fas fa-user-plus"></i> Sign Up
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => handleTabChange('login')}
              >
                <i className="fas fa-sign-in-alt"></i> Sign In
              </button>
            </li>
          </>
        ) : (
          <>
            <li className="nav-item user-info">
              <span className="nav-link user-name">
                <i className="fas fa-user"></i> {user?.name || 'User'}
              </span>
            </li>
            <li className="nav-item">
              <button className="nav-link" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
