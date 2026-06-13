import { useState } from "react";

export default function ContadorAvancado() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Exercício 5 - Contador Avançado</h2>

      <p>Valor: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>
        + Aumentar
      </button>

      <button onClick={() => setContador(contador - 1)}>
        - Diminuir
      </button>

      <button onClick={() => setContador(0)}>
        Reset
      </button>
    </div>
  );
}