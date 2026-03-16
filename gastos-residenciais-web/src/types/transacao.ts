export interface TransacaoRequestDto {
  descricao: string;
  valor: number;
  tipo: number;
  categoriaId: number;
  pessoaId: number;
}

export interface TransacaoResponseDto {
  id: number;
  descricao: string;
  valor: number;
  tipo: number;
  categoriaId: number;
  categoriaDescricao: string;
  pessoaId: number;
  pessoaNome: string;
}
