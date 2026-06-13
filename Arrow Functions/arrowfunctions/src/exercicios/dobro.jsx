const nums = [1, 2, 3, 4, 5];

const dobrados = nums.map(n => n * 2);

export default function Dobro() {
  return (
    <div>
      <h2>Exercício 1 - Dobro</h2>
      <p>{dobrados.join(", ")}</p>
    </div>
  );
}