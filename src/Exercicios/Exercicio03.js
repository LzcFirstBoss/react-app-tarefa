import { useState } from 'react';

export default function Exercicio03() {
  const [aluno, setAluno] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!aluno.trim()) return setMensagem('Informe o nome do aluno.');
    if (!nota1 || !nota2 || !nota3) return setMensagem('Preencha todas as notas.');

    setMensagem('Enviando...');

    try {
      const resp = await fetch('http://localhost:3001/api/notas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          aluno,
          nota1: Number(nota1),
          nota2: Number(nota2),
          nota3: Number(nota3),
        }),
      });

      if (!resp.ok) throw new Error('Falha no envio');

      setMensagem('✅ Notas cadastradas! Veja no CMD.');
      setAluno('');
      setNota1('');
      setNota2('');
      setNota3('');
    } catch (err) {
      setMensagem('❌ Erro ao enviar.');
    }
  };

  return (
    <div style={{maxWidth: 520, margin: '20px auto'}}>
      <h2>Exercício 03 – Cadastro de Notas</h2>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 10}}>
        <input
          type="text"
          placeholder="Nome do Aluno"
          value={aluno}
          onChange={(e) => setAluno(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Nota 1"
          value={nota1}
          onChange={(e) => setNota1(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Nota 2"
          value={nota2}
          onChange={(e) => setNota2(e.target.value)}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Nota 3"
          value={nota3}
          onChange={(e) => setNota3(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}

      {/* Pré-visualização */}
      <div style={{marginTop: 20, border: '1px solid #ddd', padding: 10}}>
        <strong>Pré-visualização:</strong>
        <div>Aluno: {aluno || '—'}</div>
        <div>Nota 1: {nota1 || '—'}</div>
        <div>Nota 2: {nota2 || '—'}</div>
        <div>Nota 3: {nota3 || '—'}</div>
      </div>
    </div>
  );
}
