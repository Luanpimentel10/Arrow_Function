const tamanhoString = (str) => str.length;

export default function TamanhoString() {
  return (
    <div>
      <h2>Exercício 10 - Tamanho da String</h2>

      <p>"React" tem {tamanhoString("React")} letras</p>
      <p>"JavaScript" tem {tamanhoString("JavaScript")} letras</p>
    </div>
  );
}