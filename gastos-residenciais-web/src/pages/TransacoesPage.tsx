import { useEffect, useState, type SyntheticEvent } from "react";
import { AxiosError } from "axios";
import { getCategorias } from "../services/categoriasService";
import { getPessoas } from "../services/pessoasService";
import { createTransacao, getTransacoes } from "../services/transacoesService";
import type { CategoriaResponseDto } from "../types/categoria";
import type { PessoaResponseDto } from "../types/pessoa";
import type { TransacaoResponseDto } from "../types/transacao";
import { formatCurrency } from "../utils/format";
import "./TransacoesPage.css";

export default function TransacoesPage() {
  // Lista de transações retornada pela API
  const [transacoes, setTransacoes] = useState<TransacaoResponseDto[]>([]);

  // Listas usadas nos campos de seleção do formulário
  const [pessoas, setPessoas] = useState<PessoaResponseDto[]>([]);
  const [categorias, setCategorias] = useState<CategoriaResponseDto[]>([]);

  // Indica se os dados ainda estão sendo carregados
  const [loading, setLoading] = useState(true);

  // Armazena mensagens de erro exibidas na tela
  const [error, setError] = useState("");

  // Estados utilizados pelo formulário de cadastro
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("1");
  const [categoriaId, setCategoriaId] = useState("");
  const [pessoaId, setPessoaId] = useState("");

  // Carrega os dados necessários da página
  async function loadData() {
    try {
      setError("");

      const transacoesData = await getTransacoes();
      const pessoasData = await getPessoas();
      const categoriasData = await getCategorias();

      setTransacoes(transacoesData);
      setPessoas(pessoasData);
      setCategorias(categoriasData);

      // Se ainda não existir uma pessoa selecionada,
      // define automaticamente a primeira da lista
      if (pessoasData.length > 0 && pessoaId === "") {
        setPessoaId(String(pessoasData[0].id));
      }

      // Se ainda não existir uma categoria selecionada,
      // define automaticamente a primeira da lista
      if (categoriasData.length > 0 && categoriaId === "") {
        setCategoriaId(String(categoriasData[0].id));
      }
    } catch {
      setError("Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }

  // useEffect executa apenas uma vez quando a página é carregada
  // e chama a função para carregar os dados iniciais
  useEffect(() => {
    loadData();
  }, []);

  // Função chamada ao enviar o formulário de criação de transação
  async function handleSubmit(event: SyntheticEvent) {
    event.preventDefault(); // evita recarregar a página

    try {
      setError("");

      await createTransacao({
        descricao: descricao,
        valor: Number(valor),
        tipo: Number(tipo),
        categoriaId: Number(categoriaId),
        pessoaId: Number(pessoaId),
      });

      // Limpa o formulário após salvar
      setDescricao("");
      setValor("");
      setTipo("1");

      // Atualiza os dados exibidos na tela
      await loadData();
    } catch (error: unknown) {
      // Se a API retornar uma mensagem específica de erro
      // ela será exibida para o usuário
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data;

        if (typeof errorMessage === "string" && errorMessage.trim() !== "") {
          setError(errorMessage);
          return;
        }
      }

      // Mensagem genérica para erros não tratados especificamente
      setError("Erro ao cadastrar transação.");
    }
  }

  // Converte o valor numérico do tipo da transação em um texto mais legível
  function getTipoText(tipo: number) {
    if (tipo === 1) {
      return "Despesa";
    }

    if (tipo === 2) {
      return "Receita";
    }

    return "Desconhecido";
  }

  // Enquanto os dados estão sendo carregados, exibe mensagem de loading
  if (loading) {
    return <p className="transacoes-message">Carregando transações...</p>;
  }

  return (
    <div className="transacoes-page">
      <h1 className="transacoes-title">Transações</h1>

      {/* Exibe mensagem de erro caso exista */}
      {error && <p className="transacoes-error">{error}</p>}

      {/* Formulário para cadastro de nova transação */}
      <form className="transacoes-form" onSubmit={handleSubmit}>
        <div className="transacoes-form-group">
          <label htmlFor="descricao" className="transacoes-label">
            Descrição
          </label>
          <input
            id="descricao"
            className="transacoes-input"
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        {/* Campo de valor */}
        <div className="transacoes-form-group">
          <label htmlFor="valor" className="transacoes-label">
            Valor
          </label>
          <input
            id="valor"
            className="transacoes-input"
            type="number"
            step="0.01"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
        </div>

        {/* Drop-down menu com opções de tipo */}
        <div className="transacoes-form-group">
          <label htmlFor="tipo" className="transacoes-label">
            Tipo
          </label>
          <select
            id="tipo"
            className="transacoes-input"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="1">Despesa</option>
            <option value="2">Receita</option>
          </select>
        </div>

        {/* Drop-down menu com opções de categoria */}
        <div className="transacoes-form-group">
          <label htmlFor="categoriaId" className="transacoes-label">
            Categoria
          </label>
          <select
            id="categoriaId"
            className="transacoes-input"
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
          >
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.descricao}
              </option>
            ))}
          </select>
        </div>

        {/* Drop-down menu com opções de pessoa */}
        <div className="transacoes-form-group">
          <label htmlFor="pessoaId" className="transacoes-label">
            Pessoa
          </label>
          <select
            id="pessoaId"
            className="transacoes-input"
            value={pessoaId}
            onChange={(e) => setPessoaId(e.target.value)}
          >
            {pessoas.map((pessoa) => (
              <option key={pessoa.id} value={pessoa.id}>
                {pessoa.nome}
              </option>
            ))}
          </select>
        </div>

        {/* Botão para cadastrar */}
        <button className="transacoes-submit-button" type="submit">
          Cadastrar
        </button>
      </form>

      {/* Caso não exista nenhuma transação cadastrada */}
      {transacoes.length === 0 ? (
        <p className="transacoes-message">Nenhuma transação cadastrada.</p>
      ) : (
        <div className="transacoes-table-wrapper">
          <table className="transacoes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Descrição</th>
                <th>Valor</th>
                <th>Tipo</th>
                <th>Categoria</th>
                <th>Pessoa</th>
              </tr>
            </thead>

            <tbody>
              {transacoes.map((transacao) => (
                <tr key={transacao.id}>
                  <td>{transacao.id}</td>
                  <td>{transacao.descricao}</td>
                  <td>{formatCurrency(transacao.valor)}</td>
                  <td>{getTipoText(transacao.tipo)}</td>
                  <td>{transacao.categoriaDescricao}</td>
                  <td>{transacao.pessoaNome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
