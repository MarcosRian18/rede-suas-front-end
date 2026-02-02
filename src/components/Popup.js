import React, { useEffect } from 'react';

export default function Popup({ visible, tipo, mensagem, onFechar }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && visible) {
        onFechar();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [visible, onFechar]);

  if (!visible) return null;

  const icone = tipo === 'sucesso' ? 'fa-check-circle' : 'fa-exclamation-circle';
  const cor = tipo === 'sucesso' ? '#148936' : '#c13216';
  const titulo = tipo === 'sucesso' ? 'Sucesso!' : 'Erro!';

  return (
    <div className="popup-overlay" onClick={onFechar}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>
        <div className="popup-icone" style={{ color: cor }}>
          <i className={`fas ${icone}`}></i>
        </div>
        <h3 className="popup-titulo" style={{ color: cor }}>
          {titulo}
        </h3>
        <p className="popup-mensagem">{mensagem}</p>
        <button 
          className="br-button primary" 
          type="button" 
          onClick={onFechar}
          autoFocus
        >
          OK
        </button>
      </div>
    </div>
  );
}