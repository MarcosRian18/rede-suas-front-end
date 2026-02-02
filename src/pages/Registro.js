import React, { useState } from 'react';
import { registrar } from '../services/api';
import Popup from '../components/Popup';

export default function Registro() {
  const [email, setEmail] = useState('');
  const [dt_nascimento, setDtNascimento] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ visible: false, tipo: '', mensagem: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const resposta = await registrar(email, dt_nascimento, password);

      if (resposta.success) {
        setPopup({ 
          visible: true, 
          tipo: 'sucesso', 
          mensagem: resposta.message || 'Usuário registrado com sucesso!' 
        });
        
        setEmail('');
        setDtNascimento('');
        setPassword('');
      } else {
        const mensagem = resposta.errors 
          ? Object.values(resposta.errors).flat().join(' ') 
          : resposta.message || 'Erro ao registrar usuário';
        
        setPopup({ 
          visible: true, 
          tipo: 'erro', 
          mensagem 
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
    <div className="pagina-registro">
      <div className="br-card">
        <div className="card-header">
          <h2>
            <i className="fas fa-user-plus"></i> 
            Registro de Usuário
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
              <label htmlFor="dt_nascimento">Data de Nascimento</label>
              <input
                className="br-input"
                type="date"
                id="dt_nascimento"
                name="dt_nascimento"
                value={dt_nascimento}
                onChange={(e) => setDtNascimento(e.target.value)}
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
                placeholder="Digite sua senha (mínimo 6 caracteres)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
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
                    Registrando...
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus"></i> 
                    Registrar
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