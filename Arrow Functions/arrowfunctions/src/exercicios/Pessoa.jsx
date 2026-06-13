const pessoa = {
  nome: "Ana",
  idade: 25
};

const { nome } = pessoa;

export default function Pessoa() {
  return (
    <div>
      <h2>Exercício 5 - Objeto</h2>
      <p>Nome: {nome}</p>
    </div>
  );
}