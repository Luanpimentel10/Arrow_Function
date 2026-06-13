const nomes = ["ana", "joão", "maria"];

const capitalizados = nomes.map(
  n => n[0].toUpperCase() + n.slice(1)
);

export default function Nomes() {
  return (
    <div>
      <h2>Exercício 2 - Nomes Capitalizados</h2>
      <p>{capitalizados.join(", ")}</p>
    </div>
  );
}