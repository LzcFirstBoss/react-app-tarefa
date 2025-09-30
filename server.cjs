const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());            // permite chamadas do React (http://localhost:3000)
app.use(express.json());    // parse JSON

app.post('/api/pessoas', (req, res) => {
  const { nome, nascimento, telefone, endereco } = req.body || {};

  console.log('=== NOVA PESSOA CADASTRADA ===');
  console.log(`Nome: ${nome}`);
  console.log(`Data de Nascimento: ${nascimento}`);
  console.log(`Telefone: ${telefone}`);
  console.log(`Endereço: ${endereco}`);
  console.log('================================');

  res.status(201).json({ ok: true, recebido: { nome, nascimento, telefone, endereco } });
});

app.post('/api/produtos', (req, res) => {
  const { nome, preco, validade } = req.body || {};

  // imprime no CMD (onde este server roda)
  console.log('=== NOVO PRODUTO CADASTRADO ===');
  console.log(`Nome: ${nome}`);
  console.log(`Preço: R$ ${preco}`);
  console.log(`Validade: ${validade}`);
  console.log('================================');

  res.status(201).json({ ok: true, recebido: { nome, preco, validade } });
});

app.post('/api/cursos', (req, res) => {
  const { escola, endereco, telefone, curso, descricao } = req.body || {};

  if (!escola || !endereco || !telefone || !curso || !descricao) {
    return res.status(400).json({ ok: false, erro: 'Preencha todos os campos' });
  }

  console.log('=== NOVO CURSO CADASTRADO ===');
  console.log(`Escola: ${escola}`);
  console.log(`Endereço: ${endereco}`);
  console.log(`Telefone: ${telefone}`);
  console.log(`Curso: ${curso}`);
  console.log(`Descrição: ${descricao}`);
  console.log('================================');

  res.status(201).json({ ok: true, recebido: { escola, endereco, telefone, curso, descricao } });
});

app.post('/api/alunos', (req, res) => {
  try {
    const { nome, matricula, telefone, cursos, notas } = req.body || {};

    if (!nome || !matricula || !telefone) {
      return res.status(400).json({ ok: false, erro: 'Nome, matrícula e telefone são obrigatórios.' });
    }

    const cursosArr = Array.isArray(cursos) ? cursos.filter(Boolean) : [];
    const notasArr  = (Array.isArray(notas) ? notas : []).map(n => Number(n)).filter(n => !Number.isNaN(n));

    const media = notasArr.length ? (notasArr.reduce((a,b)=>a+b,0) / notasArr.length) : null;
    const status = media == null ? 'Sem notas' : (media >= 7 ? 'Aprovado' : 'Reprovado');

    console.log('=== NOVO ALUNO CADASTRADO ===');
    console.log(`Nome: ${nome}`);
    console.log(`Matrícula: ${matricula}`);
    console.log(`Telefone: ${telefone}`);
    console.log(`Cursos: ${cursosArr.join(', ') || '—'}`);
    console.log(`Notas: ${notasArr.length ? notasArr.join(', ') : '—'}`);
    console.log(`Média: ${media != null ? media.toFixed(2) : '—'} — ${status}`);
    console.log('================================');

    return res.status(201).json({ ok: true, nome, matricula, telefone, cursos: cursosArr, notas: notasArr, media, status });
  } catch (e) {
    console.error('Erro /api/alunos:', e);
    return res.status(500).json({ ok: false, erro: 'Falha interna' });
  }
});


app.post('/api/notas', (req, res) => {
  try {
    const { aluno, nota1, nota2, nota3 } = req.body || {};

    if (!aluno || nota1 == null || nota2 == null || nota3 == null) {
      return res.status(400).json({ ok: false, erro: 'Campos obrigatórios faltando' });
    }

    const n1 = Number(nota1);
    const n2 = Number(nota2);
    const n3 = Number(nota3);

    if ([n1, n2, n3].some(n => Number.isNaN(n))) {
      return res.status(400).json({ ok: false, erro: 'Notas inválidas' });
    }

    const media = (n1 + n2 + n3) / 3;
    const status = media >= 7 ? 'Aprovado' : 'Reprovado';

    console.log('=== NOVAS NOTAS CADASTRADAS ===');
    console.log(`Aluno: ${aluno}`);
    console.log(`Nota 1: ${n1}`);
    console.log(`Nota 2: ${n2}`);
    console.log(`Nota 3: ${n3}`);
    console.log(`Média: ${media.toFixed(2)} — ${status}`);
    console.log('================================');

    return res.status(201).json({ ok: true, aluno, nota1: n1, nota2: n2, nota3: n3, media, status });
  } catch (e) {
    console.error('Erro /api/notas:', e);
    return res.status(500).json({ ok: false, erro: 'Falha interna' });
  }
});


const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
