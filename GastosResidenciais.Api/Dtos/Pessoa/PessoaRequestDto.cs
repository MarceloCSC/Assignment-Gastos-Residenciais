using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Dtos.Pessoa
{
    public class PessoaRequestDto
    {
        [Required]
        [MaxLength(200)]
        public string Nome { get; set; } = string.Empty;

        public int Idade { get; set; }
    }
}