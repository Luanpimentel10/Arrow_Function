const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 120 }
];

const lista = produtos.map(
  p => `O produto ${p.nome} custa R$ ${p.preco}`
);

export default function ProdutosMap() {
  return (
    <div>
      <h2>Exercício 2 - Map + Template String</h2>

      <ul>
        {lista.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}