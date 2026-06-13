const dolarParaReal = (valor) => valor * 5.0;

export default function Conversao() {
  return (
    <div>
      <h2>Exercício 8 - Conversão de Moeda</h2>

      <p>10 dólares = R$ {dolarParaReal(10)}</p>
      <p>50 dólares = R$ {dolarParaReal(50)}</p>
    </div>
  );
}