import { useState } from 'react';

export default function Exercicio05() {
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cursos, setCursos] = useState(['']); // lista dinâmica
  const [notas, setNotas] = useState(['']);   // lista dinâmica
  const [mensagem, setMensagem] = useState('');

  const addCurso = () => setCursos([...cursos, '']);
  const rmCurso = (i) => setCursos(cursos.filter((_, idx) => idx !== i));
  const setCurso = (i, val) => setCursos(cursos.map((c, idx) => idx === i ? val : c));

  const addNota = () => setNotas([...notas, '']);
  const rmNota = (i) => setNotas(notas.filter((_, idx) => idx !== i));
  const setNota = (i, val) => setNotas(notas.map((n, idx) => idx === i ? val : n));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nome.trim())      return setMensagem('Informe o nome do aluno.');
    if (!matricula.trim()) return setMensagem('Informe a matrícula.');
    if (!telefone.trim())  return setMensagem('Informe o telefone.');

    setMensagem('Enviando...');

    try {
      const resp = await fetch('http://localhost:3001/api/alunos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          matricula: matricula.trim(),
          telefone: telefone.trim(),
          cursos: cursos.map(c => c.trim()).filter(Boolean),
          notas: notas.map(n => n === '' ? '' : Number(n)), // servidor filtra NaN
        }),
      });

      if (!resp.ok) {
        const txt = await resp.text();
        return setMensagem(`❌ Erro ao enviar (HTTP ${resp.status}). ${txt}`);
      }

      const data = await resp.json();
      setMensagem(
        `✅ Aluno cadastrado! Média: ${
          data.media != null ? Number(data.media).toFixed(2) : '—'
        } — ${data.status}. Veja o CMD.`
      );

      // limpar
      setNome(''); setMatricula(''); setTelefone('');
      setCursos(['']); setNotas(['']);
    } catch (err) {
      setMensagem(`❌ Erro ao enviar: ${err.message}`);
    }
  };

  // cálculo de média no cliente (pré-visualização)
  const notasNum = notas.map(n => Number(n)).filter(n => !Number.isNaN(n));
  const mediaPreview = notasNum.length ? (notasNum.reduce((a,b)=>a+b,0)/notasNum.length) : null;

  return (
    <div style={{maxWidth: 620, margin: '20px auto'}}>
      <h2>Exercício 05 – Cadastro de Alunos</h2>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 12}}>
        <input type="text" placeholder="Nome do Aluno" value={nome} onChange={e=>setNome(e.target.value)} />
        <input type="text" placeholder="Matrícula" value={matricula} onChange={e=>setMatricula(e.target.value)} />
        <input type="tel" placeholder="Telefone de Contato" value={telefone} onChange={e=>setTelefone(e.target.value)} />

        {/* Cursos [ ] */}
        <div style={{border: '1px solid #ddd', borderRadius: 8, padding: 10}}>
          <strong>Cursos</strong>
          {cursos.map((c, i) => (
            <div key={i} style={{display: 'flex', gap: 8, marginTop: 8}}>
              <input
                type="text"
                placeholder={`Curso ${i+1}`}
                value={c}
                onChange={e => setCurso(i, e.target.value)}
                style={{flex: 1}}
              />
              <button type="button" onClick={() => rmCurso(i)} disabled={cursos.length === 1}>Remover</button>
            </div>
          ))}
          <button type="button" onClick={addCurso} style={{marginTop: 8}}>+ Adicionar curso</button>
        </div>

        {/* Notas [ ] */}
        <div style={{border: '1px solid #ddd', borderRadius: 8, padding: 10}}>
          <strong>Notas</strong>
          {notas.map((n, i) => (
            <div key={i} style={{display: 'flex', gap: 8, marginTop: 8}}>
              <input
                type="number"
                step="0.01"
                placeholder={`Nota ${i+1}`}
                value={n}
                onChange={e => setNota(i, e.target.value)}
                style={{flex: 1}}
              />
              <button type="button" onClick={() => rmNota(i)} disabled={notas.length === 1}>Remover</button>
            </div>
          ))}
          <button type="button" onClick={addNota} style={{marginTop: 8}}>+ Adicionar nota</button>
        </div>

        <button type="submit">Cadastrar</button>
      </form>

      {mensagem && <p style={{marginTop: 8}}>{mensagem}</p>}

      {/* Pré-visualização */}
      <div style={{marginTop: 16, border: '1px solid #ddd', padding: 12, borderRadius: 8}}>
        <strong>Pré-visualização:</strong>
        <div>Nome: {nome || '—'}</div>
        <div>Matrícula: {matricula || '—'}</div>
        <div>Telefone: {telefone || '—'}</div>
        <div>Cursos: {cursos.filter(Boolean).join(', ') || '—'}</div>
        <div>Notas: {notas.filter(v => v !== '').join(', ') || '—'}</div>
        <div>Média (preview): {mediaPreview != null ? mediaPreview.toFixed(2) : '—'}</div>
      </div>
    </div>
  );
}
