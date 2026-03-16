import api from "./api";
import type {
  TransacaoRequestDto,
  TransacaoResponseDto,
} from "../types/transacao";

// Este arquivo contém as funções responsáveis por comunicar
// com os endpoints da API relacionados ao cadastro de transações.
// Cada função representa uma operação disponível no backend.

// Busca todas as transações cadastradas na API
export async function getTransacoes(): Promise<TransacaoResponseDto[]> {
  const response = await api.get<TransacaoResponseDto[]>("/transacoes");

  // Retorna os dados da resposta da API
  return response.data;
}

// Cria uma nova transação no sistema
// A API também valida as regras de negócio, como:
// - pessoa menor de 18 anos só pode ter despesas
// - categoria deve ser compatível com o tipo da transação
export async function createTransacao(
  data: TransacaoRequestDto,
): Promise<TransacaoResponseDto> {
  const response = await api.post<TransacaoResponseDto>("/transacoes", data);

  // Retorna a transação criada pela API
  return response.data;
}
