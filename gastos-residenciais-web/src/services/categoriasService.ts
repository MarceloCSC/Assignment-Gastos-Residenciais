import api from "./api";
import type {
  CategoriaRequestDto,
  CategoriaResponseDto,
} from "../types/categoria";

// Este arquivo contém as funções responsáveis por comunicar
// com os endpoints da API relacionados ao cadastro de categorias.
// Cada função representa uma operação disponível no backend.

// Busca todas as categorias cadastradas na API
export async function getCategorias(): Promise<CategoriaResponseDto[]> {
  const response = await api.get<CategoriaResponseDto[]>("/categorias");

  // Retorna os dados da resposta da API
  return response.data;
}

// Cria uma nova categoria no sistema
export async function createCategoria(
  data: CategoriaRequestDto,
): Promise<CategoriaResponseDto> {
  const response = await api.post<CategoriaResponseDto>("/categorias", data);

  // Retorna a categoria criada pela API
  return response.data;
}
