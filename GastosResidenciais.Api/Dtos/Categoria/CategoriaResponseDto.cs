using GastosResidenciais.Api.Enums;

namespace GastosResidenciais.Api.Dtos.Categoria
{
    public class CategoriaResponseDto
    {
        public int Id { get; set; }

        public string Descricao { get; set; } = string.Empty;

        public Finalidade Finalidade { get; set; }
    }
}