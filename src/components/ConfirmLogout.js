import React from 'react';

export default function ConfirmLogout({ visible, onConfirm, onCancel }) {
  if (!visible) return null;

  return (
    <div className="popup-overlay" onClick={onCancel}>
      <div className="popup-box logout-confirm" onClick={(e) => e.stopPropagation()}>
        <div className="popup-icone" style={{ color: '#c13216' }}>
          <i className="fas fa-sign-out-alt"></i>
        </div>
        <h3 className="popup-titulo">Encerrar Sessão</h3>
        <p className="popup-mensagem">
          Tem certeza que deseja sair do sistema?
        </p>
        <div className="popup-actions">
          <button 
            className="br-button secondary" 
            type="button" 
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button 
            className="br-button primary danger" 
            type="button" 
            onClick={onConfirm}
          >
            <i className="fas fa-sign-out-alt"></i>
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}