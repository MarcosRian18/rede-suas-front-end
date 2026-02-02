import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ConfirmLogout from './ConfirmLogout';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleLogoutClick = (e) => {
    e.preventDefault();
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutConfirm(false);
    setIsOpen(false);
    navigate('/acesso');
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button 
        className="br-menu-toggle"
        onClick={toggleMenu}
        aria-label="Menu"
        aria-expanded={isOpen}
      >
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {isOpen && (
        <div 
          className="br-menu-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <nav className={`br-menu ${isOpen ? 'active' : ''}`}>
        <div className="menu-panel">
          <div className="menu-header">
            <h3>Menu</h3>
            <button 
              className="menu-close"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar menu"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="menu-body">
            <ul>
              <li className="menu-item">
                <Link 
                  to="/acesso" 
                  className={location.pathname === '/acesso' ? 'active' : ''}
                  onClick={handleLinkClick}
                >
                  <i className="fas fa-sign-in-alt"></i>
                  <span>Acesso</span>
                </Link>
              </li>

              <li className="menu-item">
                <Link 
                  to="/registro"
                  className={location.pathname === '/registro' ? 'active' : ''}
                  onClick={handleLinkClick}
                >
                  <i className="fas fa-user-plus"></i>
                  <span>Registro</span>
                </Link>
              </li>

              {isAuthenticated && (
                <>
                  <li className="menu-item">
                    <Link 
                      to="/painel"
                      className={location.pathname === '/painel' ? 'active' : ''}
                      onClick={handleLinkClick}
                    >
                      <i className="fas fa-th-large"></i>
                      <span>Painel</span>
                    </Link>
                  </li>

                  <li className="menu-item logout">
                    <a href="#" onClick={handleLogoutClick}>
                      <i className="fas fa-sign-out-alt"></i>
                      <span>Encerrar Sessão</span>
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <ConfirmLogout 
        visible={showLogoutConfirm}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
      />
    </>
  );
}