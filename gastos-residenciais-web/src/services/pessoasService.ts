import api from "./api";
import type { PessoaRequestDto, PessoaResponseDto } from "../types/pessoa";

// Este arquivo contém as funções responsáveis por comunicar
// com os endpoints da API relacionados ao cadastro de pessoas.
// Cada função representa uma operação disponível no backend.

// Busca todas as pessoas cadastradas na API
export async function getPessoas(): Promise<PessoaResponseDto[]> {
  const response = await api.get<PessoaResponseDto[]>("/pessoas");

  // Retorna os dados da resposta da API
  return response.data;
}

// Cria uma nova pessoa no sistema
export async function createPessoa(
  data: PessoaRequestDto,
): Promise<PessoaResponseDto> {
  const response = await api.post<PessoaResponseDto>("/pessoas", data);

  // Retorna a pessoa criada pela API
  return response.data;
}

// Exclui uma pessoa pelo id
export async function deletePessoa(id: number): Promise<void> {
  await api.delete(`/pessoas/${id}`);
}

// Atualiza os dados de uma pessoa existente
export async function updatePessoa(
  id: number,
  data: PessoaRequestDto,
): Promise<void> {
  await api.put(`/pessoas/${id}`, data);
}
