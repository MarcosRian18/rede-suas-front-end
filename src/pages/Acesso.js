import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { acessar } from '../services/api';
import Popup from '../components/Popup';

export default function Acesso() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ visible: false, tipo: '', mensagem: '' });
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/painel');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resposta = await acessar(email, password);

      if (resposta.success) {
        login(resposta.data);
        setPopup({ 
          visible: true, 
          tipo: 'sucesso', 
          mensagem: 'Login realizado com sucesso!' 
        });
        
        setTimeout(() => {
          navigate('/painel');
        }, 1000);
      } else {
        setPopup({ 
          visible: true, 
          tipo: 'erro', 
          mensagem: resposta.message || 'Credenciais inválidas' 
        });
      }
    } catch (error) {
      setPopup({ 
        visible: true, 
        tipo: 'erro', 
        mensagem: 'Erro ao conectar com o servidor' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pagina-acesso">
      <div className="br-card">
        <div className="card-header">
          <h2>
            <i className="fas fa-sign-in-alt"></i> 
            Acesso ao Sistema
          </h2>
        </div>
        <div className="card-content">
          <form onSubmit={handleSubmit}>
            <div className="br-input-group">
              <label htmlFor="email">E-mail</label>
              <input
                className="br-input"
                type="email"
                id="email"
                name="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="br-input-group">
              <label htmlFor="password">Senha</label>
              <input
                className="br-input"
                type="password"
                id="password"
                name="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-actions">
              <button 
                className="br-button primary" 
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> 
                    Acessando...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i> 
                    Acessar
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Popup
        visible={popup.visible}
        tipo={popup.tipo}
        mensagem={popup.mensagem}
        onFechar={() => setPopup({ visible: false, tipo: '', mensagem: '' })}
      />
    </div>
  );
}