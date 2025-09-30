import { useState } from 'react';

export default function Exercicio02() {
  const [nome, setNome] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [endereco, setEndereco] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resp = await fetch('http://localhost:3001/api/pessoas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, nascimento, telefone, endereco }),
      });

      if (!resp.ok) throw new Error('Falha no envio');

      setMensagem('✅ Pessoa cadastrada! Veja no CMD.');
      setNome('');
      setNascimento('');
      setTelefone('');
      setEndereco('');
    } catch (err) {
      setMensagem('❌ Erro ao enviar.');
    }
  };

  return (
    <div style={{maxWidth: 520, margin: '20px auto'}}>
      <h2>Exercício 02 – Cadastro de Pessoa</h2>
      <form onSubmit={handleSubmit} style={{display: 'grid', gap: 10}}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <input type="date" value={nascimento} onChange={(e) => setNascimento(e.target.value)} />
        <input type="tel" placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
        <input type="text" placeholder="Endereço" value={endereco} onChange={(e) => setEndereco(e.target.value)} />
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
