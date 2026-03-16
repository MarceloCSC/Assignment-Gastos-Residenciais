import { useEffect, useState, type SyntheticEvent } from "react";
import { createCategoria, getCategorias } from "../services/categoriasService";
import type { CategoriaResponseDto } from "../types/categoria";
import "./CategoriasPage.css";

export default function CategoriasPage() {
  // Lista de categorias retornada pela API
  const [categorias, setCategorias] = useState<CategoriaResponseDto[]>([]);

  // Indica se os dados ainda estão sendo carregados
  const [loading, setLoading] = useState(true);

  // Armazena mensagens de erro exibidas na tela
  const [error, setError] = useState("");

  // Estados utilizados pelo formulário de cadastro
  const [descricao, setDescricao] = useState("");

  // Finalidade da categoria (1 = Despesa, 2 = Receita, 3 = Ambas)
  const [finalidade, setFinalidade] = useState("1");

  // Função responsável por buscar todas as categorias na API
  async function loadCategorias() {
    try {
      setError("");

      const data = await getCategorias();
      setCategorias(data);
    } catch {
      setError("Erro ao carregar categorias.");
    } finally {
      setLoading(false);
    }
  }

  // useEffect executa apenas uma vez quando a página é carregada
  // e chama a função para carregar a lista de categorias
  useEffect(() => {
    loadCategorias();
  }, []);

  // Função chamada ao enviar o formulário de criação de categoria
  async function handleSubmit(event: SyntheticEvent) {
    event.preventDefault(); // evita recarregar a página

    try {
      setError("");

      await createCategoria({
        descricao: descricao,
        finalidade: Number(finalidade),
      });

      // Limpa o formulário após salvar
      setDescricao("");
      setFinalidade("1");

      // Atualiza a lista de categorias
      await loadCategorias();
    } catch {
      setError("Erro ao cadastrar categoria.");
    }
  }

  // Converte o valor numérico da finalidade em um texto mais legível
  function getFinalidadeText(finalidade: number) {
    if (finalidade === 1) {
      return "Despesa";
    }

    if (finalidade === 2) {
      return "Receita";
    }

    if (finalidade === 3) {
      return "Ambas";
    }

    return "Desconhecida";
  }

  // Enquanto os dados estão sendo carregados, exibe mensagem de loading
  if (loading) {
    return <p className="categorias-message">Carregando categorias...</p>;
  }

  return (
    <div className="categorias-page">
      <h1 className="categorias-title">Categorias</h1>

      {/* Exibe mensagem de erro caso exista */}
      {error && <p className="categorias-error">{error}</p>}

      {/* Formulário para criar uma nova categoria */}
      <form className="categorias-form" onSubmit={handleSubmit}>
        {/* Campo de descrição */}
        <div className="categorias-form-group">
          <label htmlFor="descricao" className="categorias-label">
            Descrição
          </label>
          <input
            id="descricao"
            className="categorias-input"
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        {/* Drop-down menu com opções de finalidade */}
        <div className="categorias-form-group">
          <label htmlFor="finalidade" className="categorias-label">
            Finalidade
          </label>
          <select
            id="finalidade"
            className="categorias-input"
            value={finalidade}
            onChange={(e) => setFinalidade(e.target.value)}
          >
            <option value="1">Despesa</option>
            <option value="2">Receita</option>
            <option value="3">Ambas</option>
          </select>
        </div>

        {/* Botão para cadastrar */}
        <button className="categorias-submit-button" type="submit">
          Cadastrar
        </button>
      </form>

      {/* Caso não exista nenhuma categoria cadastrada */}
      {categorias.length === 0 ? (
        <p className="categorias-message">Nenhuma categoria cadastrada.</p>
      ) : (
        <div className="categorias-table-wrapper">
          <table className="categorias-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descrição</th>
                <th>Finalidade</th>
              </tr>
            </thead>

            <tbody>
              {categorias.map((categoria) => (
                <tr key={categoria.id}>
                  <td>{categoria.id}</td>
                  <td>{categoria.descricao}</td>

                  {/* Mostra o texto da finalidade em vez do valor numérico */}
                  <td>{getFinalidadeText(categoria.finalidade)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
