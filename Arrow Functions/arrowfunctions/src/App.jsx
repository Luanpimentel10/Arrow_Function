import Dobro from "./exercicios/Dobro";
import Nomes from "./exercicios/Nomes";
import Frutas from "./exercicios/Frutas";
import Swap from "./exercicios/Swap";
import Pessoa from "./exercicios/Pessoa";
import Lista from "./exercicios/Lista";
import Maioridade from "./exercicios/Maioridade";
import Conversao from "./exercicios/Conversao";
import Apresentacao from "./exercicios/Apresentacao";

export default function App() {
  return (
    <div>
      <h1>Lista de Exercícios - Arrow Functions</h1>

      <Dobro />
      <Nomes />
      <Frutas />
      <Swap />
      <Pessoa />
      <Lista />
      <Maioridade />
      <Conversao />
      <Apresentacao />
    </div>
  );
}