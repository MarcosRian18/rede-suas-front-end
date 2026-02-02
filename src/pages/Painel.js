import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listarUsuarios } from '../services/api';

export default function Painel() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/acesso');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    async function buscarUsuarios() {
      if (!user) return;

      try {
        const resposta = await listarUsuarios(user.email);

        if (resposta.success) {
          setUsuarios(resposta.data.usuarios || []);
          setErro(null);
        } else {
          setErro(resposta.message || 'Erro ao carregar usuários');
        }
      } catch (error) {
        setErro('Erro ao conectar com o servidor');
      } finally {
        setCarregando(false);
      }
    }

    buscarUsuarios();
  }, [user]);

  if (!isAuthenticated) return null;

  return (
    <div className="pagina-painel">
      <div className="br-card">
        <div className="card-header">
          <h2>
            <i className="fas fa-th-large"></i> 
            Painel de Usuários
          </h2>
          <span className="usuario-logado">
            <i className="fas fa-user-circle"></i> 
            {user?.email}
          </span>
        </div>
        <div className="card-content">
          {carregando ? (
            <div className="carregando">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Carregando usuários...</p>
            </div>
          ) : erro ? (
            <div className="carregando" style={{ color: '#c13216' }}>
              <i className="fas fa-exclamation-triangle"></i>
              <p>{erro}</p>
            </div>
          ) : usuarios.length === 0 ? (
            <div className="carregando">
              <i className="fas fa-info-circle"></i>
              <p>Nenhum usuário cadastrado</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="br-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>E-mail</th>
                    <th>Data de Nascimento</th>
                    <th>Idade</th>
                    <th>Cadastrado em</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((usuario) => (
                    <tr key={usuario.id}>
                      <td>{usuario.id}</td>
                      <td>{usuario.email}</td>
                      <td>{usuario.dt_nascimento}</td>
                      <td>{usuario.idade} anos</td>
                      <td>{usuario.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}