import './App.css'; 
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

import Acesso from './pages/Acesso';
import Registro from './pages/Registro';
import Painel from './pages/Painel';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/acesso" replace />} />
        <Route path="/acesso" element={<Acesso />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/painel" element={<Painel />} />
      </Routes>
    </Layout>
  );
}

export default App;