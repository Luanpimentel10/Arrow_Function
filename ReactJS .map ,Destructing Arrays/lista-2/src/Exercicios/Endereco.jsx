const cliente = {
  nome: "Ana",
  endereco: {
    cidade: "São Paulo",
    estado: "SP"
  }
};

// desestruturação aninhada
const { endereco: { cidade } } = cliente;

export default function Endereco() {
  return (
    <div>
      <h2>Exercício 4 - Desestruturação Aninhada</h2>

      <p>Cidade: {cidade}</p>
    </div>
  );
}