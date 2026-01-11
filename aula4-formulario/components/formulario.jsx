import { useState } from "react";
import "../src/formulario.css";

const Formulario = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [erro, setErro] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // validações obrigatórias
    if (!nome || !email) {
      setErro("Nome e email são obrigatórios");
      return;
    }

    const emailValido = /^\S+@\S+\.\S+$/;
    if (!emailValido.test(email)) {
      setErro("Digite um email válido");
      return;
    }

    setErro("");
    alert("Cadastro realizado com sucesso!");

    console.log({
      nome,
      email,
      telefone,
      endereco,
      observacoes,
    });

    // limpa o formulário
    setNome("");
    setEmail("");
    setTelefone("");
    setEndereco("");
    setObservacoes("");
  };

  return (
    <div className="form-container">
      <h2>Cadastro</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome *</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            placeholder="Digite seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Telefone</label>
          <input
            type="tel"
            placeholder="(00) 00000-0000"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Endereço</label>
          <input
            type="text"
            placeholder="Digite seu endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Observações</label>
          <textarea
            placeholder="Digite aqui..."
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
          />
        </div>

        {erro && <span className="erro">{erro}</span>}

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
};

export default Formulario;
