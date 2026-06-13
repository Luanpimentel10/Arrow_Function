import { useState } from "react";

export default function MostrarTexto() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <div>
      <h2>Exercício 6 - Mostrar/Ocultar Texto</h2>

      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? "Ocultar" : "Mostrar"}
      </button>

      {mostrar && <p>🔥 Esse texto aparece e desaparece!</p>}
    </div>
  );
}