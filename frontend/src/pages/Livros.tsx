import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Livro {
  id: number;
  titulo: string;
  categoria_id: number | null;
  preco: number | null;
  autor: string | null;
}

const Livros: React.FC = () => {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [formData, setFormData] = useState({ titulo: '', categoria_id: '', preco: '', autor: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchLivros = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/v1/controle_biblioteca/consultar_livros')
      .then(response => {
        setLivros(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar livros:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchLivros();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      titulo: formData.titulo,
      categoria_id: formData.categoria_id ? parseInt(formData.categoria_id) : null,
      preco: formData.preco ? parseFloat(formData.preco) : null,
      autor: formData.autor || null
    };

    if (editingId) {
      axios.put(`http://127.0.0.1:8000/api/v1/controle_biblioteca/atualizar_livro/${editingId}`, payload)
        .then(() => {
          fetchLivros();
          setEditingId(null);
          setFormData({ titulo: '', categoria_id: '', preco: '', autor: '' });
        })
        .catch(err => console.error("Erro ao atualizar:", err));
    } else {
      axios.post('http://127.0.0.1:8000/api/v1/controle_biblioteca/criar_livro/', payload)
        .then(() => {
          fetchLivros();
          setFormData({ titulo: '', categoria_id: '', preco: '', autor: '' });
        })
        .catch(err => console.error("Erro ao criar:", err));
    }
  };

  const handleEdit = (livro: Livro) => {
    setEditingId(livro.id);
    setFormData({
      titulo: livro.titulo,
      categoria_id: livro.categoria_id ? livro.categoria_id.toString() : '',
      preco: livro.preco ? livro.preco.toString() : '',
      autor: livro.autor || ''
    });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Deseja realmente deletar este livro?")) {
      axios.delete(`http://127.0.0.1:8000/api/v1/controle_biblioteca/deletar_livro/${id}`)
        .then(() => fetchLivros())
        .catch(err => console.error("Erro ao deletar:", err));
    }
  };

  return (
    <div className="page-container">
      <h2>Gerenciamento de Livros</h2>
      
      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>{editingId ? 'Editar Livro' : 'Novo Livro'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input type="text" name="titulo" placeholder="Título" value={formData.titulo} onChange={handleInputChange} required />
          <input type="text" name="autor" placeholder="Autor" value={formData.autor} onChange={handleInputChange} />
          <input type="number" step="0.01" name="preco" placeholder="Preço" value={formData.preco} onChange={handleInputChange} />
          <input type="number" name="categoria_id" placeholder="ID Categoria" value={formData.categoria_id} onChange={handleInputChange} />
          <button type="submit" style={{ cursor: 'pointer' }}>{editingId ? 'Atualizar' : 'Salvar'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ titulo: '', categoria_id: '', preco: '', autor: '' }); }} style={{ cursor: 'pointer' }}>Cancelar</button>}
        </form>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Preço</th>
                <th>ID Categoria</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {livros.length > 0 ? (
                livros.map((livro) => (
                  <tr key={livro.id}>
                    <td>{livro.id}</td>
                    <td>{livro.titulo}</td>
                    <td>{livro.autor || '-'}</td>
                    <td>{livro.preco ? `R$ ${Number(livro.preco).toFixed(2)}` : '-'}</td>
                    <td>{livro.categoria_id || '-'}</td>
                    <td>
                      <button onClick={() => handleEdit(livro)} style={{ marginRight: '5px', cursor: 'pointer' }}>Editar</button>
                      <button onClick={() => handleDelete(livro.id)} style={{ cursor: 'pointer', backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Deletar</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '20px' }}>Nenhum livro encontrado</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Livros;
