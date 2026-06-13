import { useState } from "react";

export default function FiltroLista() {
  const [busca, setBusca] = useState("");

  const nomes = ["Ana", "João", "Maria", "Carlos", "Pedro"];

  const filtrados = nomes.filter(nome =>
    nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <h2>Exercício 7 - Filtro de Lista</h2>

      <input
        type="text"
        placeholder="Buscar nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <ul>
        {filtrados.map((nome, i) => (
          <li key={i}>{nome}</li>
        ))}
      </ul>
    </div>
  );
}