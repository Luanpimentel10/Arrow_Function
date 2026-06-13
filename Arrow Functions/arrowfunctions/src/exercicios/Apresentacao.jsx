const apresentacao = (nome, idade) =>
  `Olá, meu nome é ${nome} e tenho ${idade} anos`;

export default function Apresentacao() {
  return (
    <div>
      <h2>Exercício 9 - Template String</h2>

      <p>{apresentacao("Luan", 20)}</p>
      <p>{apresentacao("Maria", 25)}</p>
    </div>
  );
}