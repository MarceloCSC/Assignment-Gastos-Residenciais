using GastosResidenciais.Api.Enums;
using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.Api.Dtos.Transacao
{
    public class TransacaoRequestDto
    {
        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; } = string.Empty;

        public decimal Valor { get; set; }

        public TransacaoTipo Tipo { get; set; }

        public int CategoriaId { get; set; }

        public int PessoaId { get; set; }
    }
}