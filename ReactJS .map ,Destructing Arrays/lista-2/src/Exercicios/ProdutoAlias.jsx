const produto = {
  nome: "Notebook",
  preco: 3500
};

// alias (renomeando "nome" para "produtoNome")
const { nome: produtoNome } = produto;

export default function ProdutoAlias() {
  return (
    <div>
      <h2>Exercício 1 - Alias</h2>

      <p>Nome original no objeto: Notebook</p>
      <p>Nome com alias: {produtoNome}</p>
    </div>
  );
}