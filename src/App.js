import { useState } from 'react';
import Exercicio01 from './Exercicios/Exercicio01';
import Exercicio02 from './Exercicios/Exercicio02';
import Exercicio03 from './Exercicios/Exercicio03';
import Exercicio04 from './Exercicios/Exercicio04';
import Exercicio05 from './Exercicios/Exercicio05';

export default function App() {
  const [exercicio, setExercicio] = useState(1);

  return (
    <div style={{padding: 20}}>
      <h1>Exercícios React</h1>
      <div style={{marginBottom: 20, display: 'flex', gap: 8, flexWrap: 'wrap'}}>
        <button onClick={() => setExercicio(1)}>Exercício 01</button>
        <button onClick={() => setExercicio(2)}>Exercício 02</button>
        <button onClick={() => setExercicio(3)}>Exercício 03</button>
        <button onClick={() => setExercicio(4)}>Exercício 04</button>
        <button onClick={() => setExercicio(5)}>Exercício 05</button>
      </div>

      {exercicio === 1 && <Exercicio01 />}
      {exercicio === 2 && <Exercicio02 />}
      {exercicio === 3 && <Exercicio03 />}
      {exercicio === 4 && <Exercicio04 />}
      {exercicio === 5 && <Exercicio05 />}
    </div>
  );
}
