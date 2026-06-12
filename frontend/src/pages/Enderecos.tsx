import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Endereco {
  id: number;
  cep: string;
  endereco: string;
  bairro: string | null;
  cidade: string;
  estado: string;
  regiao: string | null;
}

const Enderecos: React.FC = () => {
  const [enderecos, setEnderecos] = useState<Endereco[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [formData, setFormData] = useState({ cep: '', endereco: '', bairro: '', cidade: '', estado: '', regiao: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchEnderecos = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/v1/controle_aluno/consultar_enderecos')
      .then(response => {
        setEnderecos(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erro ao buscar endereços:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEnderecos();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      cep: formData.cep,
      endereco: formData.endereco,
      bairro: formData.bairro || null,
      cidade: formData.cidade,
      estado: formData.estado,
      regiao: formData.regiao || null
    };

    if (editingId) {
      axios.put(`http://127.0.0.1:8000/api/v1/controle_aluno/atualizar_endereco/${editingId}`, payload)
        .then(() => {
          fetchEnderecos();
          setEditingId(null);
          setFormData({ cep: '', endereco: '', bairro: '', cidade: '', estado: '', regiao: '' });
        })
        .catch(err => console.error("Erro ao atualizar:", err));
    } else {
      axios.post('http://127.0.0.1:8000/api/v1/controle_aluno/criar_endereco/', payload)
        .then(() => {
          fetchEnderecos();
          setFormData({ cep: '', endereco: '', bairro: '', cidade: '', estado: '', regiao: '' });
        })
        .catch(err => console.error("Erro ao criar:", err));
    }
  };

  const handleEdit = (endereco: Endereco) => {
    setEditingId(endereco.id);
    setFormData({
      cep: endereco.cep,
      endereco: endereco.endereco,
      bairro: endereco.bairro || '',
      cidade: endereco.cidade,
      estado: endereco.estado,
      regiao: endereco.regiao || ''
    });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Deseja realmente deletar este endereço?")) {
      axios.delete(`http://127.0.0.1:8000/api/v1/controle_aluno/deletar_endereco/${id}`)
        .then(() => fetchEnderecos())
        .catch(err => console.error("Erro ao deletar:", err));
    }
  };

  return (
    <div className="page-container">
      <h2>Gerenciamento de Endereços</h2>
      
      <div style={{ marginBottom: '20px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>{editingId ? 'Editar Endereço' : 'Novo Endereço'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input type="text" name="cep" placeholder="CEP" value={formData.cep} onChange={handleInputChange} required />
          <input type="text" name="endereco" placeholder="Endereço" value={formData.endereco} onChange={handleInputChange} required />
          <input type="text" name="bairro" placeholder="Bairro" value={formData.bairro} onChange={handleInputChange} />
          <input type="text" name="cidade" placeholder="Cidade" value={formData.cidade} onChange={handleInputChange} required />
          <input type="text" name="estado" placeholder="Estado" value={formData.estado} onChange={handleInputChange} required />
          <input type="text" name="regiao" placeholder="Região" value={formData.regiao} onChange={handleInputChange} />
          <button type="submit" style={{ cursor: 'pointer' }}>{editingId ? 'Atualizar' : 'Salvar'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ cep: '', endereco: '', bairro: '', cidade: '', estado: '', regiao: '' }); }} style={{ cursor: 'pointer' }}>Cancelar</button>}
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
                <th>CEP</th>
                <th>Endereço</th>
                <th>Bairro</th>
                <th>Cidade</th>
                <th>Estado</th>
                <th>Região</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {enderecos.length > 0 ? (
                enderecos.map((end) => (
                  <tr key={end.id}>
                    <td>{end.id}</td>
                    <td>{end.cep}</td>
                    <td>{end.endereco}</td>
                    <td>{end.bairro || '-'}</td>
                    <td>{end.cidade}</td>
                    <td>{end.estado}</td>
                    <td>{end.regiao || '-'}</td>
                    <td>
                      <button onClick={() => handleEdit(end)} style={{ marginRight: '5px', cursor: 'pointer' }}>Editar</button>
                      <button onClick={() => handleDelete(end.id)} style={{ cursor: 'pointer', backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Deletar</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '20px' }}>Nenhum endereço encontrado</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Enderecos;