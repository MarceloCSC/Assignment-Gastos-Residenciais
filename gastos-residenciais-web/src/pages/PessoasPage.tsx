import { useEffect, useState, type SyntheticEvent } from "react";
import {
  createPessoa,
  deletePessoa,
  updatePessoa,
  getPessoas,
} from "../services/pessoasService";
import type { PessoaResponseDto } from "../types/pessoa";
import "./PessoasPage.css";

export default function PessoasPage() {
  // Lista de pessoas retornada pela API
  const [pessoas, setPessoas] = useState<PessoaResponseDto[]>([]);

  // Indica se os dados ainda estão sendo carregados
  const [loading, setLoading] = useState(true);

  // Armazena mensagens de erro exibidas na tela
  const [error, setError] = useState("");

  // Estados utilizados pelo formulário de cadastro/edição
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  // Guarda o id da pessoa sendo editada.
  // Quando é null, significa que estamos criando uma nova pessoa.
  const [editingId, setEditingId] = useState<number | null>(null);

  // Função responsável por buscar todas as pessoas na API
  async function loadPessoas() {
    try {
      setError("");

      const data = await getPessoas();
      setPessoas(data);
    } catch {
      setError("Erro ao carregar pessoas.");
    } finally {
      setLoading(false);
    }
  }

  // useEffect executa apenas uma vez quando a página é carregada
  // e chama a função para carregar a lista de pessoas
  useEffect(() => {
    loadPessoas();
  }, []);

  // Função chamada ao enviar o formulário
  // Responsável por criar ou atualizar uma pessoa
  async function handleSubmit(event: SyntheticEvent) {
    event.preventDefault(); // evita recarregar a página

    try {
      setError("");

      const data = {
        nome: nome,
        idade: Number(idade),
      };

      // Se existe um editingId, significa que estamos editando
      // Caso contrário, estamos criando uma nova pessoa
      if (editingId !== null) {
        await updatePessoa(editingId, data);
      } else {
        await createPessoa(data);
      }

      // Limpa o formulário após salvar
      setNome("");
      setIdade("");
      setEditingId(null);

      // Atualiza a lista de pessoas
      await loadPessoas();
    } catch {
      setError("Erro ao salvar pessoa.");
    }
  }

  // Função responsável por excluir uma pessoa
  async function handleDelete(id: number) {
    try {
      setError("");

      await deletePessoa(id);

      // Após excluir, recarrega a lista
      await loadPessoas();
    } catch {
      setError("Erro ao excluir pessoa.");
    }
  }

  // Enquanto os dados estão sendo carregados, exibe mensagem de loading
  if (loading) {
    return <p className="pessoas-message">Carregando pessoas...</p>;
  }

  return (
    <div className="pessoas-page">
      <h1 className="pessoas-title">Pessoas</h1>

      {/* Exibe mensagem de erro caso exista */}
      {error && <p className="pessoas-error">{error}</p>}

      {/* Formulário para criar ou editar pessoa */}
      <form className="pessoas-form" onSubmit={handleSubmit}>
        {/* Campo de nome */}
        <div className="pessoas-form-group">
          <label htmlFor="nome" className="pessoas-label">
            Nome
          </label>
          <input
            id="nome"
            className="pessoas-input"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        {/* Campo de idade */}
        <div className="pessoas-form-group">
          <label htmlFor="idade" className="pessoas-label">
            Idade
          </label>
          <input
            id="idade"
            className="pessoas-input"
            type="number"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />
        </div>

        {/* O texto do botão muda dependendo se estamos criando ou editando */}
        <button className="pessoas-submit-button" type="submit">
          {editingId !== null ? "Salvar" : "Cadastrar"}
        </button>
      </form>

      {/* Caso não exista nenhuma pessoa cadastrada */}
      {pessoas.length === 0 ? (
        <p className="pessoas-message">Nenhuma pessoa cadastrada.</p>
      ) : (
        <div className="pessoas-table-wrapper">
          <table className="pessoas-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Idade</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {pessoas.map((pessoa) => (
                <tr key={pessoa.id}>
                  <td>{pessoa.id}</td>
                  <td>{pessoa.nome}</td>
                  <td>{pessoa.idade}</td>

                  <td className="pessoas-actions">
                    {/* Botão para editar a pessoa */}
                    <button
                      className="pessoas-action-button"
                      type="button"
                      onClick={() => {
                        setNome(pessoa.nome);
                        setIdade(String(pessoa.idade));
                        setEditingId(pessoa.id);
                      }}
                    >
                      Editar
                    </button>

                    {/* Botão para excluir a pessoa */}
                    <button
                      className="pessoas-action-button pessoas-action-button-danger"
                      type="button"
                      onClick={() => handleDelete(pessoa.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
