const usuariosAPI = [
  { id: 1, nome: "Ana", email: "ana@email.com", senha: "123" },
  { id: 2, nome: "João", email: "joao@email.com", senha: "456" },
  { id: 3, nome: "Maria", email: "maria@email.com", senha: "789" }
];

// limpa dados sensíveis (remove senha)
const usuariosLimpos = usuariosAPI.map(({ id, nome }) => {
  return { id, nome };
});

export default function ApiLimpa() {
  return (
    <div>
      <h2>Exercício 6 - Limpeza de API</h2>

      <ul>
        {usuariosLimpos.map(user => (
          <li key={user.id}>
            ID: {user.id} | Nome: {user.nome}
          </li>
        ))}
      </ul>
    </div>
  );
}