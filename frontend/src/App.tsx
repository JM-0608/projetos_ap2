import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Alunos from './pages/Alunos';
import Enderecos from './pages/Enderecos';
import Livros from './pages/Livros';
import Notas from './pages/Notas';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-brand">Gestão Escolar e Biblioteca</div>
          <ul className="nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/alunos">Alunos</Link></li>
            <li><Link to="/enderecos">Endereços</Link></li>
            <li><Link to="/livros">Livros</Link></li>
            <li><Link to="/notas">Notas</Link></li>
          </ul>
        </nav>
        
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/alunos" element={<Alunos />} />
            <Route path="/enderecos" element={<Enderecos />} />
            <Route path="/livros" element={<Livros />} />
            <Route path="/notas" element={<Notas />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;