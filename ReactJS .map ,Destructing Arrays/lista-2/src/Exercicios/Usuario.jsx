function mostrarUsuario({ nome, email }) {
  return `Nome: ${nome} | Email: ${email}`;
}

const usuario = {
  nome: "Luan",
  email: "luan@email.com",
  senha: "123456" // ignorado
};

export default function Usuario() {
  return (
    <div>
      <h2>Exercício 3 - Desestruturação em Parâmetros</h2>

      <p>{mostrarUsuario(usuario)}</p>
    </div>
  );
}function mostrarUsuario({ nome, email }) {
  return `Nome: ${nome} | Email: ${email}`;
}

const usuario = {
  nome: "Luan",
  email: "luan@email.com",
  senha: "123456" // ignorado
};

export default function Usuario() {
  return (
    <div>
      <h2>Exercício 3 - Desestruturação em Parâmetros</h2>

      <p>{mostrarUsuario(usuario)}</p>
    </div>
  );
}