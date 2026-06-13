import { useState } from "react";

export default function InputNome() {
  const [nome, setNome] = useState("");

  return (
    <div>
      <h2>Exercício 2 - Input Controlado</h2>

      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <p>Seu nome é: {nome}</p>
    </div>
  );
}