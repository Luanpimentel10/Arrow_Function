import { useState } from "react";

export default function Toggle() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <h2>Exercício 3 - Toggle ON/OFF</h2>

      <p>Status: {ligado ? "ON" : "OFF"}</p>

      <button onClick={() => setLigado(!ligado)}>
        Alternar
      </button>
    </div>
  );
}