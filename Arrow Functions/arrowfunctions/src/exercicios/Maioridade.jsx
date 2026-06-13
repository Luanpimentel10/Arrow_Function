const verificarIdade = (idade) =>
  idade >= 18 ? "Maior de idade" : "Menor de idade";

export default function Maioridade() {
  return (
    <div>
      <h2>Exercício 7 - Maioridade</h2>
      <p>{verificarIdade(20)}</p>
      <p>{verificarIdade(15)}</p>
    </div>
  );
}