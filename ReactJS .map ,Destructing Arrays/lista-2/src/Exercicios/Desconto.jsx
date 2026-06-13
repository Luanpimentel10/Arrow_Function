const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 120 }
];

// aplica 10% de desconto
const produtosComDesconto = produtos.map(produto => {
  return {
    ...produto,
    preco: produto.preco * 0.9
  };
});

export default function Desconto() {
  return (
    <div>
      <h2>Exercício 5 - Spread + Desconto</h2>

      <ul>
        {produtosComDesconto.map((p, i) => (
          <li key={i}>
            {p.nome} - R$ {p.preco.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}