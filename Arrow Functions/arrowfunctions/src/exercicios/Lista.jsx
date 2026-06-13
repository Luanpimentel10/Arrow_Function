const itens = ["Caderno", "Lápis", "Borracha"];

const listaFormatada = itens.map((valor, i) => {
  return `Índice ${i}: Valor ${valor}`;
});

export default function Lista() {
  return (
    <div>
      <h2>Exercício 6 - Map com Índice</h2>

      <ul>
        {listaFormatada.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}