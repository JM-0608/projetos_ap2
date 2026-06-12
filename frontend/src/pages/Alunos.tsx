import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Aluno {
  id: number;
  matricula: string;
  nome_aluno: string;
  email: string | null;
  endereco_id: number | null;
}

const Alunos: React.FC = () => {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [formData, setFormData] = useState({ matricula: '', nome_aluno: '', email: '', endereco_id: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchAlunos = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/v1/controle_aluno/consultar_alunos')
      .then(response => {
        setAlunos(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar alunos:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAlunos();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      matricula: formData.matricula,
      nome_aluno: formData.nome_aluno,
      email: formData.email || null,
      endereco_id: formData.endereco_id ? parseInt(formData.endereco_id) : null
    };

    if (editingId) {
      axios.put(`http://127.0.0.1:8000/api/v1/controle_aluno/atualizar_aluno/${editingId}`, payload)
        .then(() => {
          fetchAlunos();
          setEditingId(null);
          setFormData({ matricula: '', nome_aluno: '', email: '', endereco_id: '' });
        })
        .catch(err => console.error("Erro ao atualizar:", err));
    } else {
      axios.post('http://127.0.0.1:8000/api/v1/controle_aluno/criar_aluno/', payload)
        .then(() => {
          fetchAlunos();
          setFormData({ matricula: '', nome_aluno: '', email: '', endereco_id: '' });
        })
        .catch(err => console.error("Erro ao criar:", err));
    }
  };

  const handleEdit = (aluno: Aluno) => {
    setEditingId(aluno.id);
    setFormData({
      matricula: aluno.matricula,
      nome_aluno: aluno.nome_aluno,
      email: aluno.email || '',
      endereco_id: aluno.endereco_id ? aluno.endereco_id.toString() : ''
    });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Deseja realmente deletar este aluno?")) {
      axios.delete(`http://127.0.0.1:8000/api/v1/controle_aluno/deletar_aluno/${id}`)
        .then(() => fetchAlunos())
        .catch(err => console.error("Erro ao deletar:", err));
    }
  };

  return (
    <div className="page-container">
      <h2>Gerenciamento de Alunos</h2>
      
      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>{editingId ? 'Editar Aluno' : 'Novo Aluno'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input type="text" name="matricula" placeholder="Matrícula" value={formData.matricula} onChange={handleInputChange} required />
          <input type="text" name="nome_aluno" placeholder="Nome" value={formData.nome_aluno} onChange={handleInputChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} />
          <input type="number" name="endereco_id" placeholder="ID Endereço" value={formData.endereco_id} onChange={handleInputChange} />
          <button type="submit" style={{ cursor: 'pointer' }}>{editingId ? 'Atualizar' : 'Salvar'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ matricula: '', nome_aluno: '', email: '', endereco_id: '' }); }} style={{ cursor: 'pointer' }}>Cancelar</button>}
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
                <th>Matrícula</th>
                <th>Nome</th>
                <th>Email</th>
                <th>ID Endereço</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {alunos.length > 0 ? (
                alunos.map((aluno) => (
                  <tr key={aluno.id}>
                    <td>{aluno.id}</td>
                    <td>{aluno.matricula}</td>
                    <td>{aluno.nome_aluno}</td>
                    <td>{aluno.email || '-'}</td>
                    <td>{aluno.endereco_id || '-'}</td>
                    <td>
                      <button onClick={() => handleEdit(aluno)} style={{ marginRight: '5px', cursor: 'pointer' }}>Editar</button>
                      <button onClick={() => handleDelete(aluno.id)} style={{ cursor: 'pointer', backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Deletar</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '20px' }}>Nenhum aluno encontrado</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Alunos;