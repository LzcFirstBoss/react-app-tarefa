import { useState } from 'react';

export default function Exercicio01() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [validade, setValidade] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resp = await fetch('http://localhost:3001/api/produtos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          preco: Number(preco).toFixed(2),
          validade,
        }),
      });

      if (!resp.ok) throw new Error('Falha no envio');

      setMensagem('✅ Produto cadastrado! Veja no CMD.');
      setNome('');
      setPreco('');
      setValidade('');
    } catch (err) {
      setMensagem('❌ Erro ao enviar.');
    }
  };

  return (
    <div style={{maxWidth: 520, margin: '20px auto'}}>
      <h2>Exercício 01 – Cadastro de Produto</h2>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 10}}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <input type="number" step="0.01" placeholder="Preço" value={preco} onChange={(e) => setPreco(e.target.value)} />
        <input type="date" value={validade} onChange={(e) => setValidade(e.target.value)} />
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
