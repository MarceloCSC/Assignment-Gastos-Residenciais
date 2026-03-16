using GastosResidenciais.Api.Enums;
using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Dtos.Categoria
{
    public class CategoriaRequestDto
    {
        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        public Finalidade Finalidade { get; set; }
    }
}