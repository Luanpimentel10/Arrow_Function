import { useState } from "react";

export default function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Exercício 1 - Contador</h2>

      <p>Valor: {contador}</p>

      <button onClick={() => setContador(contador + 1)}>
        + Aumentar
      </button>

      <button onClick={() => setContador(contador - 1)}>
        - Diminuir
      </button>
    </div>
  );
}