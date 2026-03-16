import api from "./api";
import type {
  RelatorioTotaisPorPessoaResponseDto,
  RelatorioTotaisPorCategoriaResponseDto,
} from "../types/relatorio";

// Este arquivo contém as funções responsáveis por comunicar
// com os endpoints da API relacionados aos relatórios do sistema.
// Cada função busca um tipo específico de relatório no backend.

// Busca o relatório de totais por pessoa
// Este relatório contém para cada pessoa:
// - total de receitas
// - total de despesas
// - saldo
// Também inclui um total geral consolidado.
export async function getTotaisPorPessoa(): Promise<RelatorioTotaisPorPessoaResponseDto> {
  const response = await api.get<RelatorioTotaisPorPessoaResponseDto>(
    "/relatorios/totais-por-pessoa",
  );

  // Retorna os dados da resposta da API
  return response.data;
}

// Busca o relatório de totais por categoria
// Este relatório contém para cada categoria:
// - total de receitas
// - total de despesas
// - saldo
// Também inclui um total geral consolidado.
export async function getTotaisPorCategoria(): Promise<RelatorioTotaisPorCategoriaResponseDto> {
  const response = await api.get<RelatorioTotaisPorCategoriaResponseDto>(
    "/relatorios/totais-por-categoria",
  );

  // Retorna os dados da resposta da API
  return response.data;
}
