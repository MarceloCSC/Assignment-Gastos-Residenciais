export interface TotalPorPessoaDto {
  pessoaId: number;
  pessoaNome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotalPorCategoriaDto {
  categoriaId: number;
  categoriaDescricao: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotalGeralDto {
  totalReceitas: number;
  totalDespesas: number;
  saldoLiquido: number;
}

export interface RelatorioTotaisPorPessoaResponseDto {
  totaisPorPessoa: TotalPorPessoaDto[];
  totalGeral: TotalGeralDto;
}

export interface RelatorioTotaisPorCategoriaResponseDto {
  totaisPorCategoria: TotalPorCategoriaDto[];
  totalGeral: TotalGeralDto;
}
