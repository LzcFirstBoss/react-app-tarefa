import { useState } from 'react';

export default function Exercicio04() {
  const [escola, setEscola] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [curso, setCurso] = useState('');
  const [descricao, setDescricao] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!escola || !endereco || !telefone || !curso || !descricao) {
      return setMensagem('❌ Preencha todos os campos.');
    }

    setMensagem('Enviando...');

    try {
      const resp = await fetch('http://localhost:3001/api/cursos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ escola, endereco, telefone, curso, descricao }),
      });

      if (!resp.ok) throw new Error('Falha no envio');

      setMensagem('✅ Curso cadastrado! Veja o CMD.');
      setEscola('');
      setEndereco('');
      setTelefone('');
      setCurso('');
      setDescricao('');
    } catch (err) {
      setMensagem('❌ Erro ao enviar.');
    }
  };

  return (
    <div style={{maxWidth: 520, margin: '20px auto'}}>
      <h2>Exercício 04 – Cadastro de Cursos</h2>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 10}}>
        <input
          type="text"
          placeholder="Nome da Escola"
          value={escola}
          onChange={(e) => setEscola(e.target.value)}
        />
        <input
          type="text"
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />
        <input
          type="tel"
          placeholder="Telefone de Contato"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nome do Curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
        />
        <textarea
          placeholder="Descrição do Curso"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          rows={4}
        />
        <button type="submit">Cadastrar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}

      {/* Pré-visualização */}
      <div style={{marginTop: 20, border: '1px solid #ddd', padding: 10}}>
        <strong>Pré-visualização:</strong>
        <div>Escola: {escola || '—'}</div>
        <div>Endereço: {endereco || '—'}</div>
        <div>Telefone: {telefone || '—'}</div>
        <div>Curso: {curso || '—'}</div>
        <div>Descrição: {descricao || '—'}</div>
      </div>
    </div>
  );
}
