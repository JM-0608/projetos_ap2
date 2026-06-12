import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Nota {
  id: number;
  aluno_id: number;
  disciplina_id: number;
  nota: number | null;
}

const Notas: React.FC = () => {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [formData, setFormData] = useState({ aluno_id: '', disciplina_id: '', nota: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchNotas = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/v1/controle_aluno/consultar_notas')
      .then(response => {
        setNotas(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar notas:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchNotas();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      aluno_id: parseInt(formData.aluno_id),
      disciplina_id: parseInt(formData.disciplina_id),
      nota: formData.nota ? parseFloat(formData.nota) : null
    };

    if (editingId) {
      axios.put(`http://127.0.0.1:8000/api/v1/controle_aluno/atualizar_nota/${editingId}`, payload)
        .then(() => {
          fetchNotas();
          setEditingId(null);
          setFormData({ aluno_id: '', disciplina_id: '', nota: '' });
        })
        .catch(err => console.error("Erro ao atualizar:", err));
    } else {
      axios.post('http://127.0.0.1:8000/api/v1/controle_aluno/criar_nota/', payload)
        .then(() => {
          fetchNotas();
          setFormData({ aluno_id: '', disciplina_id: '', nota: '' });
        })
        .catch(err => console.error("Erro ao criar:", err));
    }
  };

  const handleEdit = (notaObj: Nota) => {
    setEditingId(notaObj.id);
    setFormData({
      aluno_id: notaObj.aluno_id.toString(),
      disciplina_id: notaObj.disciplina_id.toString(),
      nota: notaObj.nota ? notaObj.nota.toString() : ''
    });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Deseja realmente deletar esta nota?")) {
      axios.delete(`http://127.0.0.1:8000/api/v1/controle_aluno/deletar_nota/${id}`)
        .then(() => fetchNotas())
        .catch(err => console.error("Erro ao deletar:", err));
    }
  };

  return (
    <div className="page-container">
      <h2>Gerenciamento de Notas</h2>
      
      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>{editingId ? 'Editar Nota' : 'Nova Nota'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input type="number" name="aluno_id" placeholder="ID Aluno" value={formData.aluno_id} onChange={handleInputChange} required />
          <input type="number" name="disciplina_id" placeholder="ID Disciplina" value={formData.disciplina_id} onChange={handleInputChange} required />
          <input type="number" step="0.01" name="nota" placeholder="Nota" value={formData.nota} onChange={handleInputChange} />
          <button type="submit" style={{ cursor: 'pointer' }}>{editingId ? 'Atualizar' : 'Salvar'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ aluno_id: '', disciplina_id: '', nota: '' }); }} style={{ cursor: 'pointer' }}>Cancelar</button>}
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
                <th>ID Aluno</th>
                <th>ID Disciplina</th>
                <th>Nota</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {notas.length > 0 ? (
                notas.map((notaObj) => (
                  <tr key={notaObj.id}>
                    <td>{notaObj.id}</td>
                    <td>{notaObj.aluno_id}</td>
                    <td>{notaObj.disciplina_id}</td>
                    <td>{notaObj.nota ?? '-'}</td>
                    <td>
                      <button onClick={() => handleEdit(notaObj)} style={{ marginRight: '5px', cursor: 'pointer' }}>Editar</button>
                      <button onClick={() => handleDelete(notaObj.id)} style={{ cursor: 'pointer', backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Deletar</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '20px' }}>Nenhuma nota encontrada</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Notas;
