const frutas = ["Maçã", "Banana"];

const [f1, f2] = frutas;

export default function Frutas() {
  return (
    <div>
      <h2>Exercício 3 - Desestruturação de Array</h2>
      <p>Fruta 1: {f1}</p>
      <p>Fruta 2: {f2}</p>
    </div>
  );
}