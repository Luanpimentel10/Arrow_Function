let a = 1;
let b = 2;

// troca de valores (swap)
[a, b] = [b, a];

export default function Swap() {
  return (
    <div>
      <h2>Exercício 4 - Swap</h2>
      <p>A: {a}</p>
      <p>B: {b}</p>
    </div>
  );
}