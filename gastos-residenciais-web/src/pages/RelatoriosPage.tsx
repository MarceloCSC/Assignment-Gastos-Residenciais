import { useEffect, useState } from "react";
import {
  getTotaisPorPessoa,
  getTotaisPorCategoria,
} from "../services/relatoriosService";
import type {
  RelatorioTotaisPorPessoaResponseDto,
  RelatorioTotaisPorCategoriaResponseDto,
} from "../types/relatorio";
import { formatCurrency } from "../utils/format";
import "./RelatoriosPage.css";

export default function RelatoriosPage() {
  // Define qual relatório está sendo exibido no momento
  const [relatorioType, setRelatorioType] = useState("pessoa");

  // Armazena os dados do relatório de totais por pessoa
  const [relatorioPorPessoa, setRelatorioPorPessoa] =
    useState<RelatorioTotaisPorPessoaResponseDto | null>(null);

  // Armazena os dados do relatório de totais por categoria
  const [relatorioPorCategoria, setRelatorioPorCategoria] =
    useState<RelatorioTotaisPorCategoriaResponseDto | null>(null);

  // Indica se os dados ainda estão sendo carregados
  const [loading, setLoading] = useState(true);

  // Armazena mensagens de erro exibidas na tela
  const [error, setError] = useState("");

  // Carrega os dados dos relatórios
  async function loadRelatorios() {
    try {
      setError("");

      const totaisPorPessoa = await getTotaisPorPessoa();
      const totaisPorCategoria = await getTotaisPorCategoria();

      setRelatorioPorPessoa(totaisPorPessoa);
      setRelatorioPorCategoria(totaisPorCategoria);
    } catch {
      setError("Erro ao carregar relatórios.");
    } finally {
      setLoading(false);
    }
  }

  // useEffect executa apenas uma vez quando a página é carregada
  // e chama a função para carregar os dados dos relatórios
  useEffect(() => {
    loadRelatorios();
  }, []);

  // Enquanto os dados estão sendo carregados, exibe mensagem de loading
  if (loading) {
    return <p className="relatorios-message">Carregando relatórios...</p>;
  }

  // Exibe mensagem de erro caso exista
  if (error) {
    return <p className="relatorios-error">{error}</p>;
  }

  return (
    <div className="relatorios-page">
      <h1 className="relatorios-title">Relatórios</h1>

      {/* Botões para alternar entre os dois tipos de relatório */}
      <div className="relatorios-toggle">
        <button
          className={`relatorios-toggle-button ${
            relatorioType === "pessoa" ? "relatorios-toggle-button-active" : ""
          }`}
          type="button"
          onClick={() => setRelatorioType("pessoa")}
        >
          Totais por Pessoa
        </button>

        <button
          className={`relatorios-toggle-button ${
            relatorioType === "categoria"
              ? "relatorios-toggle-button-active"
              : ""
          }`}
          type="button"
          onClick={() => setRelatorioType("categoria")}
        >
          Totais por Categoria
        </button>
      </div>

      {/* Exibe o relatório de totais por pessoa */}
      {relatorioType === "pessoa" && relatorioPorPessoa && (
        <div className="relatorios-section">
          <h2 className="relatorios-section-title">
            Relatório de Totais por Pessoa
          </h2>

          {relatorioPorPessoa.totaisPorPessoa.length === 0 ? (
            <p className="relatorios-message">Nenhuma pessoa cadastrada.</p>
          ) : (
            <div className="relatorios-table-wrapper">
              <table className="relatorios-table">
                <thead>
                  <tr>
                    <th>Pessoa</th>
                    <th>Total de Receitas</th>
                    <th>Total de Despesas</th>
                    <th>Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {relatorioPorPessoa.totaisPorPessoa.map((item) => (
                    <tr key={item.pessoaId}>
                      <td>{item.pessoaNome}</td>
                      <td>{formatCurrency(item.totalReceitas)}</td>
                      <td>{formatCurrency(item.totalDespesas)}</td>
                      <td>{formatCurrency(item.saldo)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Exibe o total geral de todas as pessoas */}
          <div className="relatorios-total-geral">
            <h3 className="relatorios-total-title">Total Geral</h3>
            <p>
              Receitas:{" "}
              {formatCurrency(relatorioPorPessoa.totalGeral.totalReceitas)}
            </p>
            <p>
              Despesas:{" "}
              {formatCurrency(relatorioPorPessoa.totalGeral.totalDespesas)}
            </p>
            <p>
              Saldo Líquido:{" "}
              {formatCurrency(relatorioPorPessoa.totalGeral.saldoLiquido)}
            </p>
          </div>
        </div>
      )}

      {/* Exibe o relatório de totais por categoria */}
      {relatorioType === "categoria" && relatorioPorCategoria && (
        <div className="relatorios-section">
          <h2 className="relatorios-section-title">
            Relatório de Totais por Categoria
          </h2>

          {relatorioPorCategoria.totaisPorCategoria.length === 0 ? (
            <p className="relatorios-message">Nenhuma categoria cadastrada.</p>
          ) : (
            <div className="relatorios-table-wrapper">
              <table className="relatorios-table">
                <thead>
                  <tr>
                    <th>Categoria</th>
                    <th>Total de Receitas</th>
                    <th>Total de Despesas</th>
                    <th>Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {relatorioPorCategoria.totaisPorCategoria.map((item) => (
                    <tr key={item.categoriaId}>
                      <td>{item.categoriaDescricao}</td>
                      <td>{formatCurrency(item.totalReceitas)}</td>
                      <td>{formatCurrency(item.totalDespesas)}</td>
                      <td>{formatCurrency(item.saldo)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Exibe o total geral de todas as categorias */}
          <div className="relatorios-total-geral">
            <h3 className="relatorios-total-title">Total Geral</h3>
            <p>
              Receitas:{" "}
              {formatCurrency(relatorioPorCategoria.totalGeral.totalReceitas)}
            </p>
            <p>
              Despesas:{" "}
              {formatCurrency(relatorioPorCategoria.totalGeral.totalDespesas)}
            </p>
            <p>
              Saldo Líquido:{" "}
              {formatCurrency(relatorioPorCategoria.totalGeral.saldoLiquido)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
