import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="br-header" id="header">
      <div className="container-lg">
        <div className="header-top">
          <div className="header-logo">
            <img 
              src="https://www.gov.br/++theme++padrao_govbr/img/govbr-logo-large.png" 
              alt="Logo do Governo Federal" 
            />
            <span className="br-divider vertical"></span>
            <div className="header-sign">Rede SUAS</div>
          </div>

          <div className="header-actions">
            {isAuthenticated ? (
              <button 
                className="br-sign-in large" 
                type="button"
                onClick={() => navigate('/painel')}
              >
                <i className="fas fa-user" aria-hidden="true"></i>
                <span className="ml-2">{user?.email}</span>
              </button>
            ) : (
              <button 
                className="br-sign-in large" 
                type="button"
                onClick={() => navigate('/acesso')}
              >
                <i className="fas fa-user" aria-hidden="true"></i>
                <span className="ml-2">Entrar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}